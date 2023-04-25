import { Logger } from '@nestjs/common';
import { ConnectedSocket, MessageBody, OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import {Server,Socket} from 'socket.io';
import { SalleEnchereService } from './salle-enchere.service';
@WebSocketGateway({namespace: 'salle-enchere',cors:'*'})
export class SalleEnchereGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect{
  constructor(){}
  private logger:Logger = new Logger("SalleEnchereGateway")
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
  handleJoinRoom(@ConnectedSocket() client :Socket,@MessageBody() data:{id:number,roomId:number}): string {
    this.logger.log("Client joined room : "+client.id)
    this.server.to("room").fetchSockets().then((sockets)=>{sockets.forEach((socket)=>{console.log(socket.id)})})
    client.join("room"/**A remplacer par room + roomId */);
   // this.salleEnchereService.sendProductAuction(client)
    return 'Hello world!';
  }
  //Ajouter Auth() pour vérifier si l'utilisateur est connecté ou non et a déja rejoint la room
  @SubscribeMessage("leaveRoom")
  handleLeaveRoom(@ConnectedSocket() client :Socket,@MessageBody() data:{id:number,roomId:number}): string {
    client.leave('room');
    return "Hello world!"
  }
  @SubscribeMessage('addBid')
  handleAddBid(@ConnectedSocket() client :Socket,@MessageBody() data:{id:number,roomId:number,amount:number}): string {
    return 'Hello world!';
  }
  getServer():Server{return this.server}
}
