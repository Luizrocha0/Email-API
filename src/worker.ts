// src/worker.ts
import { Worker } from "bullmq";
import { connection } from "./connection";
import { QUEUE_NAME, type EmailJobData } from "./queue";
import { sendMail } from "./services/mailService";

export function startEmailWorker() {
    const worker = new Worker<EmailJobData>(
        QUEUE_NAME,
        async (job) => {
            console.log(`[worker] Processando job:`, job.id);
            
            const result = await sendMail(job.data.to, job.data.subject, job.data.body);

            return {
                sentAt: new Date().toISOString(),
                to: job.data.to,
                messageId: result.messageId 
            };
        },
        { connection }
    );

    worker.on("completed", (job, result) => {
        console.log(`[worker] Job ${job.id} concluido. Email enviado para: ${result.to}`);
    });

    worker.on("failed", (job, error) => {
        console.error(`[worker] Job ${job?.id} falhou:`, error.message);
    });

    return worker;
}