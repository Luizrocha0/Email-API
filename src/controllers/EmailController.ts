import { Request, Response } from "express";
import { z } from "zod";
import { emailQueue } from "../queue";

export class EmailController {
  async send(req: Request, res: Response) {
    const emailSchema = z.object({
      to: z.string().email("Formato de e-mail inválido"),
      subject: z.string().min(1, "O assunto é obrigatório"),
      body: z.string().min(1, "O corpo da mensagem é obrigatório"),
    });

    const validation = emailSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: "Dados de entrada inválidos",
        details: validation.error.format() 
      });
    }

    const { to, subject, body } = validation.data;
    
    const job = await emailQueue.add('send-email', { to, subject, body });
    
    return res.status(202).json({
      message: "Seu envio está sendo processado",
      jobId: job.id,
    });
  }

  async getStatus(req: Request, res: Response) {
    const { id } = req.params; 

    if (typeof id !== 'string') {
      return res.status(400).json({ error: 'Formato de ID inválido' });
    }

    const job = await emailQueue.getJob(id);

    if (!job) {
        return res.status(404).json({ error: 'Job não encontrado' });
    }

    const state = await job.getState(); 

    return res.json({
      id: job.id,
      name: job.name,
      state,
      data: job.data,
      result: job.returnvalue,
      failedReason: job.failedReason
    });
  }
}