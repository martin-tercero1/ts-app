// Changes like making id is only string, would affect all the
// places where the BaseModel is used or extended from

export interface BaseModel {
  // id: string | number;
  readonly id: string;
  readonly createdAt: Date;
  updatedAt: Date;
}
