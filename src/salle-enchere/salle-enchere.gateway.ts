import { Inject, Logger, UseGuards, forwardRef } from '@nestjs/common';
import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, SubscribeMessage, WebSocketGateway, WsResponse } from '@nestjs/websockets';
import {Server,Socket} from 'socket.io';
import { SalleEnchereService } from './salle-enchere.service';
import { AuthGuard } from '@nestjs/passport';
@WebSocketGateway({cors:'*'})
export class SalleEnchereGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect{
  constructor(@Inject(forwardRef(() => SalleEnchereService)) private salleEnchereService:SalleEnchereService){}
  private readonly logger:Logger = new Logger("SalleEnchereGateway")
  private server:Server;
  afterInit(server: Server) {
    this.server = server;
    this.logger.log("Gateway initialized")
  }
  handleConnection(client: Socket, ...args: any[]) {
    this.logger.log("Client connected : "+client.id)
  }
  handleDisconnect(client: Socket) {
    this.logger.log("Client disconnected : "+client.id)
  }
  //Ajouter Auth() pour vérifier si l'utilisateur est connecté ou non et n'a pas déja rejoint la room

  @SubscribeMessage('joinRoom')
  async handleJoinRoom(@ConnectedSocket() client :Socket,@MessageBody() data:{id:number}): Promise<WsResponse<string>> {
    const checkUserIsInroom =  true
    if(checkUserIsInroom){
      return {event:"error",data:"User already in room"}
    }
    else{
      this.logger.log("Client joined room : "+client.id)
      if(this.salleEnchereService.joinRoom(data.id,client)){
        client.join(data.id.toString());
        return {event:"success",data:"User joined room"}
      }
      else{
        return {event:"error",data:"User not in room"}
      }
    }
  }
  //Ajouter Auth() pour vérifier si l'utilisateur est connecté ou non et a déja rejoint la room
  @SubscribeMessage("leaveRoom")
  async handleLeaveRoom(@ConnectedSocket() client :Socket,@MessageBody() data:{id:number}): Promise<WsResponse<string>>{
    const checkUserIsInroom = true//await this.checkIfUserIsInRoom(client,data.id)
    if(checkUserIsInroom){
      client.leave("room"/**A remplacer par room + roomId */);
      this.logger.log("Client left room : "+client.id)
      return {event:"success",data:"User left room"}
    }
    else{
      return {event:"error",data:"User not in room"}
    }
  }

  @SubscribeMessage('addBid')
  async handleAddBid(@ConnectedSocket() client :Socket,@MessageBody() data:{amount:number,idUser:number}) {
    this.logger.log("Client added bid : "+client.id)
    return this.salleEnchereService.addBid(data.amount,data.idUser)
    .then((value)=>{
      client.emit("getNotification",{type:"success",title:"Bid added",message:"Your bid has been added"})
      return value})
    .catch((err)=>{
      client.emit("getNotification",{type:"error",title:"Bid not added",message:"Your bid has not been added "+err})
      return err})
  }
  getServer():Server{return this.server}
  // async checkIfUserIsInRoom(client:Socket,id:number):Promise<boolean>{
  //   return this.server.to(id.toString()).fetchSockets().then((clients) => {
  //     return clients.some((clientA) => clientA.id === client.id);
  //   });
  // }
}
