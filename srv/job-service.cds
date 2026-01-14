using db from '../db/schema';

service JobService {

  action runJob(jobName : String) returns String;

  entity Tasks       as projection on db.CW_ITM_WN_TASKS;
  entity Processes   as projection on db.CW_ITM_WN_PROCESS;
  entity Owners      as projection on db.CW_ITM_WN_TASK_OWNERS;
  entity Attributes  as projection on db.CW_ITM_WN_TASK_ATTRIBUTES;
}
