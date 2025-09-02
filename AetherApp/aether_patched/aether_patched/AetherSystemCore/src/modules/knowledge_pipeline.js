class KnowledgePipeline {
  constructor() {
    this.sources = [];
  }
  ingest(source) {
    this.sources.push(source);
  }
  status() {
    return `${this.sources.length} items ingested`;
  }
}

module.exports = KnowledgePipeline;
