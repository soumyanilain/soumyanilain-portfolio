/**
 * chat/fitLocal.js — Fit check without the AI
 *
 * Used when the Groq call fails. Compares the skills named in a pasted job
 * description with his, by keyword, and lists the common ones he doesn't have.
 * Keep HAS in step with knowledge.js; add to LACKS when a skill is missing.
 */

const PWC = 'his work at PwC';

// [name, pattern, where he used it]
const HAS = [
  ['Java', /\bjava\b/i, PWC],
  ['Spring Boot', /\bspring\b/i, PWC],
  ['React', /\breact(?:\.?js)?\b/i, `${PWC}, and MatchTARA`],
  ['REST APIs', /\brest(?:ful)?\b(?=[ -]*(?:api|service|endpoint|web))/i, PWC],
  ['AWS', /\baws\b|amazon web services/i, `${PWC}, and a Cloud Practitioner certification`],
  ['Azure', /\bazure\b/i, `${PWC}, an Azure Fundamentals certification, and Resume Matcher`],
  ['Google Cloud', /\bgcp\b|google cloud/i, 'Sourcebook, on Cloud Run'],
  ['JavaScript / TypeScript', /javascript|typescript/i, 'listed in his toolkit; MatchTARA is React and Node.js'],
  ['Node.js', /\bnode(?:\.?js)?\b/i, 'MatchTARA'],
  ['Angular', /\bangular\b/i, 'listed in his toolkit'],
  ['Python', /\bpython\b/i, 'Resume Matcher and Sourcebook'],
  ['SQL', /\bsql\b|postgres/i, 'MatchTARA (PostgreSQL) and Resume Matcher (Spark SQL)'],
  ['MongoDB', /mongo/i, 'listed in his toolkit'],
  ['Docker', /docker|containeri[sz]/i, 'Resume Matcher and Sourcebook'],
  ['Kubernetes', /kubernetes|\bk8s\b/i, 'listed in his toolkit'],
  ['CI/CD', /\bci ?\/ ?cd\b|github actions|continuous (?:integration|delivery|deployment)/i, 'Sourcebook, deployed with GitHub Actions'],
  ['Apache Spark', /\bspark\b/i, 'Resume Matcher'],
  ['Kafka', /\bkafka\b/i, 'listed in his toolkit'],
  ['Machine learning', /machine learning|\bml\b/i, 'Resume Matcher (Spark MLlib) and MotionLCM'],
  ['PyTorch', /pytorch/i, 'MotionLCM'],
  ['LLMs and RAG', /\bllms?\b|\brag\b|retrieval.augmented|generative ai|\bgenai\b/i, 'Sourcebook'],
  ['LangChain', /langchain/i, 'listed in his toolkit'],
  ['Tableau', /tableau/i, 'five public workbooks'],
  ['D3.js', /\bd3(?:\.js)?\b/i, 'Netflix Viewing Behavior'],
  ['C++', /\bc\+\+/i, 'Cortex-M3 Simulator'],
  ['C', /(?:^|[\s,(/])c(?=[\s]*(?:,|\/|\)|and\b|or\b|programming|language))(?!\+\+|#)/im, 'Ember RTOS'],
  ['Embedded and RTOS', /embedded (?:systems?|software|c\b|linux|firmware)|firmware|\brtos\b/i, 'Ember RTOS, tested in emulation'],
  ['ARM and assembly', /\barm\b|cortex-?m|assembly language|\bassembler\b/i, 'Ember RTOS and Cortex-M3 Simulator'],
  ['GDB', /\bgdb\b/i, 'Cortex-M3 Simulator'],
];

const LACKS = [
  ['Go', /\bgolang\b|\bGo\b(?=\s*(?:,|\/|\)|or\b|and\b|programming))/], ['Rust', /\brust\b/i], ['Ruby', /\bruby\b/i],
  ['Kotlin', /\bkotlin\b/i], ['Swift', /\bSwift\b/], ['Scala', /\bscala\b/i], ['C#/.NET', /c#|\.net\b/i],
  ['PHP', /\bphp\b/i], ['Vue', /\bvue(?:\.?js)?\b/i], ['Django', /\bdjango\b/i], ['GraphQL', /graphql/i],
  ['Terraform', /terraform/i], ['Ansible', /ansible/i], ['Jenkins', /jenkins/i],
  ['Prometheus / Grafana', /prometheus|grafana/i], ['Redis', /\bredis\b/i], ['Snowflake', /snowflake/i],
  ['Databricks', /databricks/i], ['Airflow', /airflow/i], ['dbt', /\bdbt\b/i], ['Power BI', /power ?bi/i],
  ['TensorFlow', /tensorflow/i], ['CUDA', /\bcuda\b/i], ['Verilog / RTL', /verilog|\bvhdl\b|\brtl\b/i],
  ['FreeRTOS / Zephyr', /freertos|zephyr/i], ['Linux kernel or driver work', /linux kernel|device drivers?|kernel drivers?/i],
  ['I2C / SPI / CAN', /\bi2c\b|\bspi\b|\bcan bus\b/i],
];

const LIMIT = 8;
const EMAIL = 'soumyanilain@gmail.com';

export function localFit(job) {
  const has = HAS.filter(([, pattern]) => pattern.test(job));
  const lacks = LACKS.filter(([, pattern]) => pattern.test(job));
  if (!has.length && !lacks.length) {
    return `I couldn't find any skills I recognize in that text. Try pasting the requirements section of the job description, or email him at ${EMAIL}.`;
  }

  const parts = ["The AI isn't reachable right now, so this is a **quick keyword check**, not a full comparison."];
  if (has.length) {
    parts.push(`**He has**\n${has.slice(0, LIMIT).map(([name, , where]) => `- ${name}: ${where}`).join('\n')}`);
  }
  if (lacks.length) {
    parts.push(`**Not listed on his portfolio**\n${lacks.slice(0, LIMIT).map(([name]) => `- ${name}`).join('\n')}`);
  }
  parts.push(`For anything else, email him at ${EMAIL}.`);
  return parts.join('\n\n');
}
