// src/queue.ts
import { Queue } from "bullmq";
import { connection } from "./connection";

export const QUEUE_NAME = "email";

export interface EmailJobData {
    to: string;
    subject: string;
    body: string;
}

export const emailQueue = new Queue<EmailJobData>(QUEUE_NAME, {
    connection,
    defaultJobOptions: {
        attempts: 3, 
        backoff: {
            type: 'exponential',
            delay: 5000,
        },
        removeOnComplete: true, 
    }
});