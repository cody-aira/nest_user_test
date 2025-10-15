export class ListGroupResponse {
  public result: boolean;
  public groups: Array<{
    _id: string;
    name: string;
    permission: string;
  }>;
}