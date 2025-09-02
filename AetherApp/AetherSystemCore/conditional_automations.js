const { CronJob } = require('cron');

class Automations {
  constructor() {
    this.jobs = [];
  }

  schedule(cronTime, taskFn) {
    try {
      const job = new CronJob(cronTime, async () => {
        console.log('[Automation] Running job at', new Date().toISOString());
        try {
          await taskFn();
        } catch (err) {
          console.error('[Automation] Job error:', err);
        }
      }, null, true);
      this.jobs.push(job);
      console.log('[Automation] Scheduled job:', cronTime);
      return job;
    } catch (err) {
      console.error('[Automation] Failed to schedule:', err);
      return null;
    }
  }

  listJobs() {
    return this.jobs.map((job, idx) => ({
      index: idx,
      running: job.running,
      nextDates: job.nextDates().toString()
    }));
  }

  stopAll() {
    this.jobs.forEach(job => job.stop());
    this.jobs = [];
  }
}

module.exports = new Automations();
