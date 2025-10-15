import { Model } from 'mongoose';

export class LoginRequest {
  public username: string;
  public password: string;
  public fid: string;
}