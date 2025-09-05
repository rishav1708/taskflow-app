import { Server as SocketIOServer, Socket } from 'socket.io';

export const setupSocketHandlers = (io: SocketIOServer) => {
  io.on('connection', (socket: Socket) => {
    console.log(`🔌 User connected: ${socket.id}`);

    // Join project room
    socket.on('join-project', (projectId: string) => {
      socket.join(`project-${projectId}`);
      console.log(`👥 User ${socket.id} joined project ${projectId}`);
    });

    // Leave project room
    socket.on('leave-project', (projectId: string) => {
      socket.leave(`project-${projectId}`);
      console.log(`👋 User ${socket.id} left project ${projectId}`);
    });

    // Handle task updates
    socket.on('task-update', (data) => {
      socket.to(`project-${data.projectId}`).emit('task-updated', data);
    });

    // Handle task moves
    socket.on('task-move', (data) => {
      socket.to(`project-${data.projectId}`).emit('task-moved', data);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`🔌 User disconnected: ${socket.id}`);
    });
  });
};
