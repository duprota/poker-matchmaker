DO $$
DECLARE u uuid; a uuid; b uuid; eid uuid; gid uuid; sid uuid; item uuid; ga uuid; gb uuid; job uuid; n integer;
BEGIN
 SELECT id INTO u FROM auth.users LIMIT 1;
 SELECT id INTO a FROM players ORDER BY id LIMIT 1;
 SELECT id INTO b FROM players WHERE id<>a ORDER BY id LIMIT 1;
 BEGIN
  PERFORM set_config('request.jwt.claim.sub',u::text,true);
  INSERT INTO expenses(description,total_amount,paid_by_player_id) VALUES('ISOLATED TEST',100,a) RETURNING id INTO eid;
  INSERT INTO expense_splits(expense_id,player_id,amount) VALUES(eid,a,50),(eid,b,50);
  INSERT INTO ledger_entries(player_id,amount,entry_type,expense_id) VALUES(a,100,'expense',eid),(a,-50,'expense',eid),(b,-50,'expense',eid);
  INSERT INTO settlements(status) VALUES('active') RETURNING id INTO sid;
  INSERT INTO settlement_items(settlement_id,from_player_id,to_player_id,amount,paid_at) VALUES(sid,b,a,50,now()) RETURNING id INTO item;
  INSERT INTO ledger_entries(player_id,amount,entry_type,settlement_item_id) VALUES(b,50,'settlement',item),(a,-50,'settlement',item);
  PERFORM edit_expense(eid,'ISOLATED CORRECTION',120,b,NULL,jsonb_build_array(jsonb_build_object('player_id',a,'amount',60),jsonb_build_object('player_id',b,'amount',60)));
  IF (SELECT sum(amount) FROM ledger_entries WHERE expense_id=eid AND player_id=a)<>-60 OR (SELECT sum(amount) FROM ledger_entries WHERE expense_id=eid AND player_id=b)<>60 THEN RAISE EXCEPTION 'Expense delta incorrect'; END IF;
  IF (SELECT count(*) FROM ledger_entries WHERE settlement_item_id=item)<>2 OR (SELECT paid_at FROM settlement_items WHERE id=item) IS NULL THEN RAISE EXCEPTION 'Payment history altered'; END IF;
  SELECT count(*) INTO n FROM ledger_entries WHERE expense_id=eid;
  PERFORM edit_expense(eid,'ISOLATED CORRECTION',120,b,NULL,jsonb_build_array(jsonb_build_object('player_id',a,'amount',60),jsonb_build_object('player_id',b,'amount',60)));
  IF (SELECT count(*) FROM ledger_entries WHERE expense_id=eid)<>n THEN RAISE EXCEPTION 'Duplicate expense delta'; END IF;
  INSERT INTO games(name,status,manager_id,date) VALUES('ISOLATED TEST','ongoing',u,now()) RETURNING id INTO gid;
  INSERT INTO game_players(game_id,player_id,initial_buyin,total_rebuys) VALUES(gid,a,100,0) RETURNING id INTO ga;
  INSERT INTO game_players(game_id,player_id,initial_buyin,total_rebuys) VALUES(gid,b,100,0) RETURNING id INTO gb;
  job:=change_game_completion(gid,'finalize',jsonb_build_array(jsonb_build_object('id',ga,'final_result',200),jsonb_build_object('id',gb,'final_result',0)));
  UPDATE game_reconciliation_jobs SET status='completed' WHERE id=job;
  IF (SELECT count(*) FROM ledger_entries WHERE game_id=gid)<>2 THEN RAISE EXCEPTION 'Missing game entries'; END IF;
  job:=change_game_completion(gid,'reopen');
  UPDATE game_reconciliation_jobs SET status='completed' WHERE id=job;
  IF (SELECT count(*) FROM ledger_entries WHERE game_id=gid)<>0 THEN RAISE EXCEPTION 'Reopen did not remove game entries'; END IF;
  job:=change_game_completion(gid,'finalize',jsonb_build_array(jsonb_build_object('id',ga,'final_result',0),jsonb_build_object('id',gb,'final_result',200)));
  IF (SELECT count(*) FROM ledger_entries WHERE game_id=gid)<>2 OR (SELECT sum(amount) FROM ledger_entries WHERE game_id=gid)<>0 THEN RAISE EXCEPTION 'Repeated finalization inconsistent'; END IF;
  RAISE EXCEPTION 'ISOLATED_TEST_PASSED_ROLLBACK';
 EXCEPTION WHEN OTHERS THEN
  IF SQLERRM <> 'ISOLATED_TEST_PASSED_ROLLBACK' THEN RAISE; END IF;
 END;
END $$;