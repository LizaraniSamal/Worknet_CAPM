namespace db;

entity CW_ITM_WN_TASKS {
  TASK_ID           : String;
  SYSTEM_ID         : String;
  TASK_TYPE         : String;
  PROCESS_NAME      : String;
  PROCESS_ID        : String;
  TASK_DESC         : String;
  STATUS            : String;
  PRIORITY          : Integer;
  COMP_DEADLINE     : Timestamp;
  CRITICAL_DEADLINE : Timestamp;
  CREATED_BY        : String;
  CREATED_ON        : Timestamp;
  UPDATED_BY        : String;
  UPDATED_ON        : Timestamp;
  COMPLETED_AT      : Timestamp;
  COMPLETED_BY      : String;
}

entity CW_ITM_WN_PROCESS {
  PROCESS_ID   : String;
  SYSTEM_ID    : String;
  PROCESS_NAME : String;
  PROCESS_DESC : String;
}

entity CW_ITM_WN_TASK_OWNERS {
  TASK_ID    : String;
  SYSTEM_ID  : String;
  OWNER_ID   : String;
  OWNER_TYPE : String;
  IS_PRIMARY : Boolean;
}

entity CW_ITM_WN_TASK_ATTRIBUTES {
  TASK_ID    : String;
  SYSTEM_ID  : String;
  ATTR_KEY   : String;
  ATTR_VALUE : String;
}
