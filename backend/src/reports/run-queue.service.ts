import { Injectable } from '@nestjs/common';

@Injectable()
export class RunQueueService {
  private readonly concurrency = 2;
  private readonly pending: Array<() => Promise<void>> = [];
  private active = 0;

  enqueue(task: () => Promise<void>) {
    this.pending.push(task);
    this.tick();
  }

  // Так сохраняется асинхронный контракт платформы без добавления Redis/BullMQ в прототип.
  private tick() {
    while (this.active < this.concurrency && this.pending.length > 0) {
      const task = this.pending.shift();
      if (!task) {
        return;
      }

      this.active += 1;
      task()
        .catch(() => undefined)
        .finally(() => {
          this.active -= 1;
          this.tick();
        });
    }
  }
}
