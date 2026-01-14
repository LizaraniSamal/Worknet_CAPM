using db from '../db/schema';

service IwmService {

  entity Execute {
    key ID : String;
    message : String;
  }
  entity Tasks as projection on db.CW_ITM_WN_TASKS

}
