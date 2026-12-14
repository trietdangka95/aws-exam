export function initializeStudyApp(questions, explanations, examSets) {
'use strict';
// Match services in the question, keywords and chosen solution, not distractor options.
const serviceDefinitions = [
 ['S3', /\bS3\b|Simple Storage Service/i],
 ['S3 Glacier', /\bGlacier\b/i],
 ['EC2', /\bEC2\b|Elastic Compute Cloud/i],
 ['EBS', /\bEBS\b|Elastic Block Store/i],
 ['EFS', /\bEFS\b|Elastic File System/i],
 ['FSx', /\bFSx\b/i],
 ['RDS', /\bRDS\b|Relational Database Service/i],
 ['Aurora', /\bAurora\b/i],
 ['DynamoDB', /\bDynamoDB\b/i],
 ['ElastiCache', /\bElastiCache\b/i],
 ['Redshift', /\bRedshift\b/i],
 ['DocumentDB', /\bDocumentDB\b/i],
 ['Neptune', /\bNeptune\b/i],
 ['MemoryDB', /\bMemoryDB\b/i],
 ['Keyspaces', /\bKeyspaces\b/i],
 ['Timestream', /\bTimestream\b/i],
 ['Lambda', /\bLambda\b/i],
 ['ECS', /\bECS\b|Elastic Container Service/i],
 ['EKS', /\bEKS\b|Elastic Kubernetes Service/i],
 ['ECR', /\bECR\b|Elastic Container Registry/i],
 ['Fargate', /\bFargate\b/i],
 ['Elastic Beanstalk', /\bElastic Beanstalk\b/i],
 ['AWS Batch', /\bAWS Batch\b/i],
 ['Lightsail', /\bLightsail\b/i],
 ['Auto Scaling', /\bAuto\s?Scaling\b|\bASG\b/i],
 ['Elastic Load Balancing (ALB / NLB)', /\b(?:ALB|NLB|ELB)\b|(?:Application|Network|Gateway|Classic|Elastic) Load Balanc(?:er|ing)/i],
 ['VPC', /\bVPC\b|Virtual Private Cloud/i],
 ['NAT Gateway', /\bNAT Gateway/i],
 ['PrivateLink', /\bPrivateLink\b/i],
 ['Route 53', /\bRoute\s?53\b/i],
 ['CloudFront', /\bCloudFront\b/i],
 ['Global Accelerator', /\bGlobal Accelerator\b/i],
 ['Direct Connect', /\bDirect Connect\b/i],
 ['AWS VPN', /\bVPN\b/i],
 ['Transit Gateway', /\bTransit Gateway\b/i],
 ['API Gateway', /\bAPI Gateway\b/i],
 ['SQS', /\bSQS\b|Simple Queue Service/i],
 ['SNS', /\bSNS\b|Simple Notification Service/i],
 ['EventBridge', /\bEventBridge\b/i],
 ['Step Functions', /\bStep Functions\b/i],
 ['Amazon MQ', /\bAmazon MQ\b/i],
 ['AppSync', /\bAppSync\b/i],
 ['SES', /\bSES\b|Simple Email Service/i],
 ['Kinesis', /\bKinesis\b/i],
 ['Data Firehose', /\bFirehose\b/i],
 ['MSK', /\bMSK\b|Managed Streaming for Apache Kafka/i],
 ['Athena', /\bAthena\b/i],
 ['AWS Glue', /\bGlue\b/i],
 ['EMR', /\bEMR\b|Elastic MapReduce/i],
 ['OpenSearch', /\bOpenSearch\b|Amazon Elasticsearch/i],
 ['QuickSight', /\bQuickSight\b/i],
 ['Lake Formation', /\bLake Formation\b/i],
 ['IAM', /\bIAM\b|Identity and Access Management/i],
 ['IAM Identity Center', /\bIdentity Center\b|\bAWS SSO\b|AWS Single Sign-On/i],
 ['Cognito', /\bCognito\b/i],
 ['KMS', /\bKMS\b|Key Management Service/i],
 ['CloudHSM', /\bCloudHSM\b/i],
 ['Secrets Manager', /\bSecrets Manager\b/i],
 ['Certificate Manager (ACM)', /\bACM\b|Certificate Manager/i],
 ['WAF', /\bWAF\b|AWS Web Application Firewall/i],
 ['Shield', /\bAWS Shield\b|\bShield (?:Advanced|Standard)\b/i],
 ['GuardDuty', /\bGuardDuty\b/i],
 ['Macie', /\bMacie\b/i],
 ['Inspector', /\b(?:Amazon )?Inspector\b/i],
 ['Security Hub', /\bSecurity Hub\b/i],
 ['Detective', /\bAmazon Detective\b/i],
 ['Network Firewall', /\bNetwork Firewall\b/i],
 ['Firewall Manager', /\bFirewall Manager\b/i],
 ['Directory Service', /\bDirectory Service\b|\b(?:AWS )?Managed Microsoft AD\b|\bAD Connector\b|\bSimple AD\b/i],
 ['AWS Organizations', /\bOrganizations\b|\bSCPs?\b|service control polic|PrincipalOrgID/i],
 ['Control Tower', /\bControl Tower\b/i],
 ['CloudWatch', /\bCloudWatch\b/i],
 ['CloudTrail', /\bCloudTrail\b/i],
 ['AWS Config', /\bAWS Config\b/i],
 ['Systems Manager', /\bSystems Manager\b|\bSSM\b|\bParameter Store\b|\bSession Manager\b/i],
 ['CloudFormation', /\bCloudFormation\b/i],
 ['AWS Backup', /\bAWS Backup\b/i],
 ['Trusted Advisor', /\bTrusted Advisor\b/i],
 ['Compute Optimizer', /\bCompute Optimizer\b/i],
 ['Cost Explorer', /\bCost Explorer\b/i],
 ['AWS Budgets', /\bAWS Budgets\b/i],
 ['Resource Access Manager (RAM)', /\bResource Access Manager\b|\bAWS RAM\b/i],
 ['Service Catalog', /\bService Catalog\b/i],
 ['Storage Gateway', /\bStorage Gateway\b|\b(?:File|Volume|Tape) Gateway\b/i],
 ['DataSync', /\bDataSync\b/i],
 ['Transfer Family', /\bTransfer Family\b|\bAWS Transfer\b/i],
 ['Snow Family', /\bSnow(?:ball|mobile|cone)\b|\bSnow Family\b/i],
 ['Database Migration Service (DMS)', /\bDMS\b|Database Migration Service/i],
 ['Application Migration Service', /\bApplication Migration Service\b|\bMGN\b/i],
 ['Migration Hub', /\bMigration Hub\b/i],
 ['Elastic Disaster Recovery', /\bElastic Disaster Recovery\b|\bCloudEndure\b/i],
 ['Application Discovery Service', /\bApplication Discovery Service\b/i],
 ['SageMaker', /\bSageMaker\b/i],
 ['Rekognition', /\bRekognition\b/i],
 ['Comprehend', /\bComprehend\b/i],
 ['Textract', /\bTextract\b/i],
 ['Transcribe', /\bTranscribe\b/i],
 ['Polly', /\bPolly\b/i],
 ['Amazon Translate', /\bAmazon Translate\b/i],
 ['Amazon Lex', /\bAmazon Lex\b/i],
 ['AWS AppFlow', /\bAppFlow\b/i],
 ['AWS Amplify', /\bAmplify\b/i],
 ['AWS Outposts', /\bOutposts\b/i],
 ['AWS IoT', /\bAWS IoT\b/i],
 ['Amazon WorkSpaces', /\bWorkSpaces\b/i],
 ['AppStream 2.0', /\bAppStream\b/i],
 ['Amazon Connect', /\bAmazon Connect\b/i],
 ['Amazon Kendra', /\bKendra\b/i],
 ['Amazon Forecast', /\bAmazon Forecast\b/i],
 ['AWS X-Ray', /\bX-Ray\b/i],
 ['AWS CodePipeline', /\bCodePipeline\b/i],
 ['AWS CodeBuild', /\bCodeBuild\b/i],
 ['AWS CodeDeploy', /\bCodeDeploy\b/i]
];
function servicesFor(q) {
 const answer = q.recommendedAnswer || q.answer || '';
 const text = [q.question, ...(q.keywords || []), q.choose,
  ...answer.split('').map(key => q.options?.[key] || '')].join(' ');
 return serviceDefinitions.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
}

'use strict';

const ExamEngine = (() => {
  const size = 65;
  const duration = 130 * 60 * 1000;

  function shuffle(items, random = Math.random) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function quotas(rows) {
    const groups = new Map();
    for (const q of rows) groups.set(q.category, (groups.get(q.category) || 0) + 1);
    const plan = [...groups].map(([category, available]) => {
      const exact = available * size / rows.length;
      return { category, count: Math.max(1, Math.floor(exact)), remainder: exact % 1 };
    });
    let remaining = size - plan.reduce((total, group) => total + group.count, 0);
    const ranked = [...plan].sort((a, b) => b.remainder - a.remainder);
    for (let i = 0; remaining > 0; i++, remaining--) ranked[i % ranked.length].count++;
    for (let i = ranked.length - 1; remaining < 0; i--) {
      const group = ranked[(i + ranked.length) % ranked.length];
      if (group.count > 1) { group.count--; remaining++; }
    }
    return plan;
  }

  function select(rows, seen = {}, random = Math.random) {
    if (rows.length < size) throw new Error('Cần ít nhất 65 câu để tạo bài thi.');
    const selected = [];
    for (const { category, count } of quotas(rows)) {
      const pool = shuffle(rows.filter(q => q.category === category), random);
      pool.sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
      selected.push(...pool.slice(0, count));
    }
    return shuffle(selected, random).map(q => q.id);
  }

  function create(ids, examNumber, now = Date.now()) {
    return {
      id: crypto.randomUUID(),
      ids: [...ids],
      examNumber,
      answers: {},
      marked: [],
      revealed: [],
      index: 0,
      startedAt: now,
      deadline: now + duration,
      submittedAt: null,
      status: 'active',
      timedOut: false
    };
  }

  function isComplete(q, choices = []) {
    return choices.length === q.answer.length;
  }

  function result(q, choices = []) {
    if (!choices.length) return 'unanswered';
    return [...choices].sort().join('') === [...q.answer].sort().join('') ? 'correct' : 'incorrect';
  }

  function grade(attempt, byId) {
    if (attempt.status !== 'submitted') throw new Error('Chỉ chấm điểm sau khi nộp bài.');
    const items = attempt.ids.map(id => ({
      question: byId.get(id),
      choices: attempt.answers[id] || [],
      status: result(byId.get(id), attempt.answers[id])
    }));
    return {
      items,
      correct: items.filter(item => item.status === 'correct').length,
      incorrect: items.filter(item => item.status === 'incorrect').length,
      unanswered: items.filter(item => item.status === 'unanswered').length
    };
  }

  function validateState(state, byId) {
    if (!state || state.version !== 1 || !state.seen || typeof state.seen !== 'object' || Array.isArray(state.seen)) return false;
    if (!Object.entries(state.seen).every(([id, count]) => byId.has(Number(id)) && Number.isSafeInteger(count) && count >= 0)) return false;
    const a = state.attempt;
    if (a === null) return true;
    if (!a || typeof a.id !== 'string' || !['active', 'submitted'].includes(a.status)) return false;
    if (a.examNumber !== undefined && (!Number.isInteger(a.examNumber) || !examSets.some(set => set.number === a.examNumber))) return false;
    if (!Array.isArray(a.ids) || a.ids.length !== size || new Set(a.ids).size !== size || !a.ids.every(id => byId.has(id))) return false;
    if (!Number.isInteger(a.index) || a.index < 0 || a.index >= size) return false;
    if (!Number.isFinite(a.startedAt) || a.startedAt < 0 || !Number.isFinite(a.deadline) || a.deadline < a.startedAt + duration) return false;
    if (a.status === 'submitted' && (!Number.isFinite(a.submittedAt) || a.submittedAt < a.startedAt || a.submittedAt > a.deadline)) return false;
    if (a.pausedAt !== undefined && a.pausedAt !== null && (a.status !== 'active' || !Number.isFinite(a.pausedAt) || a.pausedAt < a.startedAt || a.pausedAt >= a.deadline)) return false;
    if (a.revealed !== undefined && (!Array.isArray(a.revealed) || new Set(a.revealed).size !== a.revealed.length || !a.revealed.every(id => a.ids.includes(id)))) return false;
    if (!a.answers || typeof a.answers !== 'object' || Array.isArray(a.answers)) return false;
    if (!Array.isArray(a.marked) || !a.marked.every(id => a.ids.includes(id))) return false;
    return Object.entries(a.answers).every(([id, choices]) => {
      const q = byId.get(Number(id));
      return a.ids.includes(Number(id)) && Array.isArray(choices) && new Set(choices).size === choices.length &&
        choices.length <= q.answer.length && choices.every(key => Object.hasOwn(q.options, key));
    });
  }

  return { size, duration, shuffle, quotas, select, create, isComplete, grade, validateState };
})();

'use strict';

function createExamUI({ rows, labels, escapeHTML: e, toast }) {
  const key = 'saa-practice-exam-v1';
  const byId = new Map(rows.map(q => [q.id, q]));
  const area = document.getElementById('examArea');
  const content = document.getElementById('examContent');
  const notice = document.getElementById('examStorageNotice');
  const dialog = document.getElementById('examConfirm');
  let state = { version: 1, seen: {}, attempt: null };
  let storageAvailable = true;
  let pendingAction = null;
  let resultFilter = 'all';
  let expiring = false;

  function storageWarning(message) {
    notice.textContent = message;
    notice.hidden = false;
  }

  function readState() {
    if (!storageAvailable) return;
    try {
      const stored = localStorage.getItem(key);
      if (stored === null) return;
      const parsed = JSON.parse(stored);
      if (!ExamEngine.validateState(parsed, byId)) throw new Error('Invalid saved exam');
      state = parsed;
    } catch {
      storageAvailable = false;
      storageWarning('Chưa đọc được bài đã lưu. Bài đang làm sẽ được giữ trong phiên này; tải lại trang có thể làm mất bài.');
    }
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      storageAvailable = false;
      storageWarning('Trình duyệt chưa lưu được bài. Hãy giữ trang này mở đến khi nộp bài.');
    }
  }

  function finish(attempt, timedOut) {
    if (attempt.pausedAt != null) {
      attempt.deadline += Date.now() - attempt.pausedAt;
      attempt.pausedAt = null;
    }
    attempt.status = 'submitted';
    attempt.timedOut = timedOut;
    attempt.submittedAt = Math.max(attempt.startedAt, Math.min(Date.now(), attempt.deadline));
    if (dialog.open) dialog.close();
    pendingAction = null;
    resultFilter = 'all';
  }

  // Serialize tabs around a fresh read so another tab's selections stay intact.
  async function mutate(update, focusSelector) {
    const operation = () => {
      readState();
      const active = state.attempt;
      if (active?.status === 'active' && active.pausedAt == null && Date.now() >= active.deadline) finish(active, true);
      else update(state);
      saveState();
      if (!area.hidden) {
        render();
        if (focusSelector) content.querySelector(focusSelector)?.focus({ preventScroll: true });
      }
    };
    try {
      if (navigator.locks) await navigator.locks.request(key, operation);
      else operation();
    } catch {
      storageWarning('Thao tác chưa hoàn tất. Vui lòng thử lại; các lựa chọn đã lưu vẫn được giữ.');
    }
  }

  function answeredCount(attempt) {
    return attempt.ids.filter(id => ExamEngine.isComplete(byId.get(id), attempt.answers[id])).length;
  }

  function timeText(milliseconds) {
    const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function imageMarkup(path, alt) {
    return path ? `<img class="exam-source-image" src="${e(path)}" alt="${e(alt)}" loading="lazy">` : '';
  }

  function optionContent(q, letter, text) {
    return q.optionImages?.[letter] ? imageMarkup(q.optionImages[letter], text) : e(text);
  }

  function explanationMarkup(q) {
    const details = explanations[q.id];
    if (!details || !Object.keys(q.options).every(letter => typeof details[letter] === 'string' && details[letter].trim())) {
      return `<p><strong>${e(q.choose)}</strong></p><p>${e(q.why)}</p>${q.trap ? `<p><strong>Phân biệt:</strong> ${e(q.trap)}</p>` : ''}<p class="exam-small">Câu này chưa được bổ sung phân tích riêng cho từng phương án.</p>`;
    }
    return Object.keys(q.options).map(letter => `<div class="exam-option-explanation"><strong>Phương án ${e(letter)}${q.answer.includes(letter) ? ' · PDF chọn' : ''}</strong><p>${e(details[letter])}</p></div>`).join('');
  }

  function topicPlan() {
    return ExamEngine.quotas(rows).map(({ category, count }) =>
      `<div class="exam-topic"><span>${e(labels[category])}</span><b>${count} câu</b></div>`
    ).join('');
  }

  function setupMarkup() {
    return `<div class="exam-intro">
      <p class="eyebrow orange">SAA-C03 · THI THỬ</p>
      <h2>Thử sức với một đề đầy đủ.</h2>
      <p>Làm bài bằng câu hỏi và các lựa chọn tiếng Anh từ PDF. Sau mỗi câu, xem đáp án và giải thích bằng tiếng Việt.</p>
      <div class="exam-stats"><div><strong>65</strong><span>câu mỗi bài</span></div><div><strong>130</strong><span>phút làm bài</span></div><div><strong>9</strong><span>chủ đề trong PDF</span></div></div>
      <div class="exam-select"><label for="examSet">Chọn đề thi</label><select id="examSet">${examSets.map(set => `<option value="${set.number}">Đề ${set.number}${set.number === 16 ? ' · 21 câu ôn lại' : ''}</option>`).join('')}</select><button class="button exam-primary" data-exam-action="start">Bắt đầu thi thử →</button></div>
      <p class="exam-small">Thời gian bắt đầu ngay khi bấm; bạn có thể tạm dừng và tiếp tục trên cùng trình duyệt. Hết giờ sẽ tự nộp bài.</p>
    </div>
    <details class="exam-method" open><summary>Cách trộn đề và chấm điểm</summary>
      <p>Có 16 đề cố định, mỗi đề 65 câu. Đề 1–15 không lặp câu; đề 16 gồm 44 câu còn lại và 21 câu từ các đề trước. Mỗi đề chỉ có một bản cố định, dùng cùng bộ câu trên các thiết bị. Bài đang làm và kết quả chỉ lưu cho bài gần nhất trên trình duyệt này.</p>
      <p>Phân bổ chủ đề tham khảo của một đề theo tỷ lệ toàn bộ ngân hàng:</p>
      <div class="exam-topics">${topicPlan()}</div>
      <p>Câu nhiều đáp án cần chọn đúng toàn bộ tổ hợp để được 1 điểm. Câu sai hoặc bỏ trống được 0 điểm. Chấm theo đáp án PDF; các ghi chú về nguồn và đáp án đề xuất xuất hiện trong phần xem lại.</p>
      <p>Các đề được cân đối theo 9 chủ đề có sẵn trong ngân hàng, không phải theo bốn nhóm năng lực của AWS. Cần phân loại từng câu theo nội dung trước khi có thể áp dụng chính xác trọng số AWS. Điểm luyện tập tính theo số câu đúng trên 65; AWS sử dụng thang điểm quy đổi riêng.</p>
      <a href="https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html" target="_blank" rel="noopener noreferrer">Xem hướng dẫn thi AWS SAA-C03 ↗</a>
    </details>`;
  }

  function activeMarkup(attempt) {
    if (attempt.pausedAt != null) return `<section class="exam-intro" aria-labelledby="examPausedTitle">
      <p class="eyebrow orange">ĐÃ TẠM DỪNG</p><h2 id="examPausedTitle" tabindex="-1">Bài thi đang tạm dừng</h2>
      <p>Thời gian còn lại: <strong>${timeText(attempt.deadline - attempt.pausedAt)}</strong>. Bài làm được lưu trên trình duyệt này.</p>
      <button class="button exam-primary" data-exam-action="resume">Tiếp tục làm bài →</button></section>`;
    const id = attempt.ids[attempt.index];
    const q = byId.get(id);
    const selected = attempt.answers[id] || [];
    const count = q.answer.length;
    const marked = attempt.marked.includes(id);
    const answered = answeredCount(attempt);
    const revealed = (attempt.revealed || []).includes(id);
    const options = Object.entries(q.options).map(([letter, text]) => `<label class="exam-option ${revealed && q.answer.includes(letter) ? 'is-correct' : revealed && selected.includes(letter) ? 'is-incorrect' : selected.includes(letter) ? 'is-selected' : ''}">
      <input id="test-option-${letter}" type="${count > 1 ? 'checkbox' : 'radio'}" name="exam-answer" value="${letter}" data-question="${id}" ${selected.includes(letter) ? 'checked' : ''} ${revealed ? 'disabled' : ''}>
      <span class="exam-option-letter">${letter}.</span><span class="exam-option-text" lang="en">${optionContent(q, letter, text)}</span>${revealed && q.answer.includes(letter) ? '<strong>Đáp án PDF</strong>' : revealed && selected.includes(letter) ? '<strong>Bạn chọn sai</strong>' : ''}
    </label>`).join('');
    const jumps = attempt.ids.map((questionId, index) => {
      const choices = attempt.answers[questionId] || [];
      const complete = ExamEngine.isComplete(byId.get(questionId), choices);
      const flagged = attempt.marked.includes(questionId);
      const status = complete ? 'Đã chọn đủ' : choices.length ? 'Chọn chưa đủ' : 'Chưa trả lời';
      return `<button class="exam-jump ${complete ? 'is-answered' : ''} ${flagged ? 'is-marked' : ''}" data-exam-action="jump" data-index="${index}" aria-label="Câu ${index + 1}, ${status}${flagged ? ', đánh dấu xem lại' : ''}" ${index === attempt.index ? 'aria-current="step"' : ''}>${index + 1}${flagged ? '<span aria-hidden="true">★</span>' : ''}</button>`;
    }).join('');
    return `<div class="exam-toolbar">
      <div><h2>${attempt.examNumber ? `Đề ${attempt.examNumber}` : 'Thi thử'} · 65 câu</h2><span class="exam-small">Đã chọn đủ <b>${answered}/65</b> câu</span></div>
      <div class="exam-clock"><span>Còn lại</span><strong id="examTimer" role="timer" aria-label="Thời gian còn lại">${timeText(attempt.deadline - Date.now())}</strong></div>
      <button class="button" data-exam-action="pause">Ⅱ Tạm dừng</button>
      <button class="button exam-primary" data-exam-action="submit">Nộp bài</button>
    </div>
    <progress class="exam-progress" value="${answered}" max="65" aria-label="Số câu đã chọn đủ đáp án"></progress>
    <div class="exam-layout"><div>
      <article class="exam-question" aria-labelledby="examQuestionTitle">
        <div class="exam-question-top"><h3 id="examQuestionTitle" tabindex="-1">Câu ${attempt.index + 1} / 65</h3><button class="text-button" data-exam-action="mark" aria-pressed="${marked}">${marked ? '★ Đã đánh dấu' : '☆ Xem lại sau'}</button></div>
        <p class="exam-prompt" lang="en">${e(q.question)}</p>
        ${imageMarkup(q.questionImage, q.questionImageAlt)}
        <fieldset class="exam-choices"><legend>Chọn ${count} đáp án${count > 1 ? ` · Đã chọn ${selected.length}/${count}` : ''}</legend>${options}</fieldset>
        ${!revealed ? `<button class="text-button" data-exam-action="clear" ${selected.length ? '' : 'disabled'}>Bỏ lựa chọn</button>` : `<section class="exam-explanation" aria-live="polite"><h4>Giải thích đáp án PDF</h4>${explanationMarkup(q)}${q.flag ? `<aside class="notice"><strong>Cần kiểm tra:</strong> ${e(q.flag)}${q.recommendedAnswer ? `<p>Đáp án đề xuất: ${e(q.recommendedAnswer.split('').join(' + '))}. Điểm vẫn tính theo PDF.</p>` : ''}${(q.sourceUrls || []).filter(validUrl).map((url, i) => ` <a href="${e(validUrl(url))}" target="_blank" rel="noopener noreferrer">AWS ${i + 1} ↗</a>`).join('')}</aside>` : ''}</section>`}
      </article>
      <div class="exam-navigation"><button class="button" data-exam-action="previous" ${attempt.index === 0 ? 'disabled' : ''}>← Câu trước</button><button class="button exam-primary" data-exam-action="next" ${revealed && attempt.index === 64 ? 'disabled' : ''}>${revealed ? 'Câu tiếp →' : 'Kiểm tra đáp án →'}</button></div>
    </div><aside class="exam-map" aria-label="Điều hướng 65 câu">
      <h3>Danh sách câu</h3><p class="exam-small">Nền xanh = đã chọn đủ · ★ = xem lại</p>
      <div class="exam-jumps">${jumps}</div>
      <p class="exam-small">Còn ${65 - answered} câu chưa chọn đủ. Bạn có thể quay lại bất kỳ câu nào trước khi nộp.</p>
      <button class="text-button" data-exam-action="restart">Bỏ bài này và làm lại đề</button>
      <button class="text-button" data-exam-action="change-exam">Bỏ bài này và chọn đề khác</button>
    </aside></div>`;
  }

  function reviewMarkup(item, index) {
    const { question: q, choices, status } = item;
    const statusLabel = { correct: 'Đúng theo PDF', incorrect: 'Sai theo PDF', unanswered: 'Bỏ trống' }[status];
    const correctOptions = Object.entries(q.options).filter(([letter]) => q.answer.includes(letter)).map(([letter, text]) =>
      `<div class="exam-review-option is-correct"><b>${e(letter)}.</b><div lang="en">${optionContent(q, letter, text)}</div></div>`
    ).join('');
    const options = Object.entries(q.options).map(([letter, text]) => {
      const correct = q.answer.includes(letter);
      const chosen = choices.includes(letter);
      return `<div class="exam-review-option ${correct ? 'is-correct' : chosen ? 'is-incorrect' : ''}"><b>${letter}.</b><div lang="en">${optionContent(q, letter, text)}</div><span>${correct ? '✓ Đáp án PDF' : ''}${chosen ? ' · Bạn chọn' : ''}</span></div>`;
    }).join('');
    return `<article class="exam-review-card" id="exam-review-${index + 1}">
      <div class="exam-review-top"><h3>Câu ${index + 1} <span>· PDF #${q.id}</span></h3><strong class="exam-status ${status}">${statusLabel}</strong></div>
      <p class="exam-prompt" lang="en">${e(q.question)}</p>${imageMarkup(q.questionImage, q.questionImageAlt)}
      <p class="exam-selection">Bạn chọn <b>${choices.length ? e(choices.join(' + ')) : '—'}</b> · Đáp án PDF <b>${e(q.answer.split('').join(' + '))}</b></p>
      <section class="exam-correct-answer" aria-labelledby="correct-answer-${index + 1}"><h4 id="correct-answer-${index + 1}">Đáp án đúng theo PDF</h4>${correctOptions}</section>
      <div class="exam-explanation"><h4>Giải thích đáp án PDF</h4>${explanationMarkup(q)}</div>
      ${q.flag ? `<aside class="notice"><strong>Ghi chú nguồn</strong><p>${e(q.flag)}</p>${q.recommendedAnswer ? `<p>Đáp án đề xuất sau đối chiếu <b>${e(q.recommendedAnswer.split('').join(' + '))}</b>. Điểm bài này vẫn tính theo đáp án PDF.</p>` : ''}${(q.sourceUrls || []).filter(validUrl).map((url, i) => `<a href="${e(validUrl(url))}" target="_blank" rel="noopener noreferrer">Tham khảo AWS ${i + 1} ↗</a>`).join(' ')}</aside>` : ''}
      ${q.sourceNote ? `<p class="exam-small">${e(q.sourceNote)}</p>` : ''}
      <details class="exam-review-options"><summary>Xem các lựa chọn và đối chiếu đáp án</summary>${options}</details>
    </article>`;
  }

  function resultsMarkup(attempt) {
    const score = ExamEngine.grade(attempt, byId);
    const percent = (score.correct * 100 / ExamEngine.size).toLocaleString('vi', { maximumFractionDigits: 1 });
    const topics = ExamEngine.quotas(rows).map(({ category }) => {
      const group = score.items.filter(item => item.question.category === category);
      return `<div class="exam-topic"><span>${e(labels[category])}</span><b>${group.filter(item => item.status === 'correct').length}/${group.length}</b></div>`;
    }).join('');
    const filtered = score.items.map((item, index) => ({ item, index })).filter(({ item }) =>
      resultFilter === 'all' || (resultFilter === 'wrong' && item.status !== 'correct') || (resultFilter === 'unanswered' && item.status === 'unanswered')
    );
    return `<section class="exam-result" aria-labelledby="examResultTitle">
      <p class="eyebrow orange">${attempt.timedOut ? 'ĐÃ TỰ NỘP KHI HẾT GIỜ' : 'ĐÃ NỘP BÀI'}</p>
      <div class="exam-result-heading"><div><h2 id="examResultTitle" tabindex="-1">Kết quả ${attempt.examNumber ? `đề ${attempt.examNumber}` : 'thi thử'}</h2><p>Thời gian làm bài ${timeText(ExamEngine.duration - Math.max(0, attempt.deadline - attempt.submittedAt))}</p></div><button class="button exam-primary" data-exam-action="choose">Chọn đề khác →</button></div>
      <div class="exam-score"><strong>${score.correct}<span>/65</span></strong><div><b>${percent}% đúng theo PDF</b><p>${score.incorrect} câu sai · ${score.unanswered} câu bỏ trống</p></div></div>
      <p class="exam-small">Mỗi câu đúng trọn vẹn được 1 điểm. Các câu có ghi chú vẫn được chấm theo đáp án PDF. AWS sử dụng thang điểm quy đổi riêng cho kỳ thi chứng chỉ.</p>
      <details class="exam-topic-results"><summary>Kết quả theo chủ đề</summary><div class="exam-topics">${topics}</div></details>
    </section>
    <div class="exam-review-heading"><h2>Xem lại bài làm</h2><label for="examResultFilter" class="sr-only">Lọc kết quả</label><select id="examResultFilter"><option value="all" ${resultFilter === 'all' ? 'selected' : ''}>Tất cả 65 câu</option><option value="wrong" ${resultFilter === 'wrong' ? 'selected' : ''}>Câu sai / bỏ trống (${65 - score.correct})</option><option value="unanswered" ${resultFilter === 'unanswered' ? 'selected' : ''}>Chỉ câu bỏ trống (${score.unanswered})</option></select></div>
    <div class="exam-reviews">${filtered.length ? filtered.map(({ item, index }) => reviewMarkup(item, index)).join('') : '<p class="empty">Không có câu nào trong bộ lọc này.</p>'}</div>`;
  }

  function render() {
    const attempt = state.attempt;
    content.innerHTML = !attempt ? setupMarkup() : attempt.status === 'active' ? activeMarkup(attempt) : resultsMarkup(attempt);
    tick();
  }

  async function start(replaceId = null) {
    const number = replaceId ? state.attempt?.examNumber || 1 : Number(document.getElementById('examSet')?.value || 1);
    const set = examSets.find(item => item.number === number);
    if (!set) { toast('Không tìm thấy đề thi.'); return; }
    await mutate(current => {
      if (current.attempt?.status === 'active' && current.attempt.id !== replaceId) return;
      current.attempt = ExamEngine.create(set.ids, set.number);
      for (const id of current.attempt.ids) current.seen[id] = (current.seen[id] || 0) + 1;
      resultFilter = 'all';
    }, '#examQuestionTitle');
    area.scrollIntoView({ block: 'start' });
  }

  function confirmAction(action) {
    const attempt = state.attempt;
    if (!attempt || attempt.status !== 'active') return;
    const complete = answeredCount(attempt);
    document.getElementById('examConfirmTitle').textContent = action === 'submit' ? 'Nộp bài và xem kết quả?' : 'Bỏ bài đang làm?';
    document.getElementById('examConfirmText').textContent = action === 'submit'
      ? `Đã chọn đủ ${complete}/65 câu. Còn ${65 - complete} câu chưa chọn đủ và ${attempt.marked.length} câu đánh dấu xem lại. Sau khi nộp, bài làm sẽ được chấm và khóa lựa chọn.`
      : action === 'change-exam' ? 'Các lựa chọn của bài hiện tại sẽ bị xóa để chọn đề khác.' : 'Bài đang làm sẽ được làm lại từ đầu. Các lựa chọn của bài hiện tại sẽ bị xóa.';
    document.getElementById('examConfirmYes').textContent = action === 'submit' ? 'Nộp bài' : action === 'change-exam' ? 'Bỏ bài và chọn đề' : 'Bỏ bài và làm lại';
    pendingAction = { action, id: attempt.id };
    dialog.showModal();
    document.getElementById('examConfirmCancel').focus();
  }

  content.addEventListener('change', async event => {
    if (event.target.id === 'examResultFilter') {
      resultFilter = event.target.value;
      render();
      document.getElementById('examResultFilter').focus({ preventScroll: true });
      return;
    }
    const input = event.target.closest('input[data-question]');
    if (!input || !state.attempt) return;
    const attemptId = state.attempt.id;
    const questionId = Number(input.dataset.question);
    const value = input.value;
    const checked = input.checked;
    await mutate(current => {
      const a = current.attempt;
      if (a?.id !== attemptId || a.status !== 'active' || a.pausedAt != null || (a.revealed || []).includes(questionId) || !a.ids.includes(questionId)) return;
      const q = byId.get(questionId);
      const choices = new Set(a.answers[questionId] || []);
      if (q.answer.length === 1) a.answers[questionId] = [value];
      else {
        if (!checked) choices.delete(value);
        else if (choices.size < q.answer.length) choices.add(value);
        else toast(`Câu này chọn ${q.answer.length} đáp án. Bỏ một lựa chọn trước khi đổi.`);
        a.answers[questionId] = [...choices].sort();
      }
    }, `#test-option-${value}`);
  });

  content.addEventListener('click', async event => {
    const button = event.target.closest('[data-exam-action]');
    if (!button) return;
    const action = button.dataset.examAction;
    if (action === 'start') { await start(); return; }
    if (action === 'choose') { await mutate(current => { if (current.attempt?.status === 'submitted') current.attempt = null; }); return; }
    if (action === 'submit' || action === 'restart' || action === 'change-exam') { confirmAction(action); return; }
    const attemptId = state.attempt?.id;
    const originalQuestionId = state.attempt?.ids[state.attempt.index];
    await mutate(current => {
      const a = current.attempt;
      if (a?.id !== attemptId || a.status !== 'active') return;
      if (action === 'pause' && a.pausedAt == null) { a.pausedAt = Date.now(); return; }
      if (action === 'resume' && a.pausedAt != null) { a.deadline += Date.now() - a.pausedAt; a.pausedAt = null; return; }
      if (a.pausedAt != null) return;
      if (action === 'jump') a.index = Number(button.dataset.index);
      if (action === 'previous') a.index = Math.max(0, a.index - 1);
      if (action === 'next') {
        a.revealed ||= [];
        if (!a.revealed.includes(originalQuestionId)) {
          if (!ExamEngine.isComplete(byId.get(originalQuestionId), a.answers[originalQuestionId])) { toast('Hãy chọn đủ đáp án trước khi kiểm tra.'); return; }
          a.revealed.push(originalQuestionId);
        } else a.index = Math.min(64, a.index + 1);
      }
      if (action === 'clear' && !(a.revealed || []).includes(originalQuestionId)) delete a.answers[originalQuestionId];
      if (action === 'mark') {
        a.marked = a.marked.includes(originalQuestionId) ? a.marked.filter(id => id !== originalQuestionId) : [...a.marked, originalQuestionId];
      }
    }, action === 'mark' ? '[data-exam-action="mark"]' : '#examQuestionTitle');
    if (['jump', 'previous', 'next'].includes(action)) content.querySelector('.exam-question')?.scrollIntoView({ block: 'start' });
  });

  document.getElementById('examConfirmCancel').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { pendingAction = null; });
  document.getElementById('examConfirmYes').addEventListener('click', async () => {
    const pending = pendingAction;
    if (!pending) return;
    dialog.close();
    if (pending.action === 'restart') { await start(pending.id); return; }
    if (pending.action === 'change-exam') { await mutate(current => { if (current.attempt?.id === pending.id && current.attempt.status === 'active') current.attempt = null; }); return; }
    await mutate(current => {
      if (current.attempt?.id === pending.id && current.attempt.status === 'active') finish(current.attempt, false);
    }, '#examResultTitle');
    area.scrollIntoView({ block: 'start' });
  });

  function tick() {
    const attempt = state.attempt;
    if (!attempt || attempt.status !== 'active' || attempt.pausedAt != null) return;
    const remaining = attempt.deadline - Date.now();
    const timer = document.getElementById('examTimer');
    if (timer) {
      timer.textContent = timeText(remaining);
      timer.classList.toggle('is-low', remaining <= 10 * 60 * 1000);
    }
    if (remaining <= 0 && !expiring) {
      expiring = true;
      mutate(() => {}, '#examResultTitle').finally(() => { expiring = false; });
    }
  }

  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    if (event.newValue === null) {
      storageAvailable = false;
      storageWarning('Dữ liệu lưu đã bị xóa ở tab khác. Bài hiện tại tiếp tục trong phiên này.');
      return;
    }
    readState();
    if (dialog.open && (state.attempt?.id !== pendingAction?.id || state.attempt?.status !== 'active')) dialog.close();
    if (!area.hidden) render();
    tick();
  });
  document.addEventListener('visibilitychange', tick);
  readState();
  setInterval(tick, 1000);
  return { render, hasActiveAttempt: () => state.attempt?.status === 'active' };
}

'use strict';
const $ = (id) => document.getElementById(id);
const labels = {Storage:'Lưu trữ',Database:'Cơ sở dữ liệu',Network:'Mạng & phân phối',Compute:'Compute',Security:'Bảo mật',Analytics:'Phân tích dữ liệu',Integration:'Tích hợp',Migration:'Di chuyển dữ liệu',Cost:'Tối ưu chi phí'};
const titles = {all:'Ngân hàng câu hỏi',review:'Các câu cần ôn lại',known:'Các câu đã nhớ',flagged:'Các câu cần kiểm tra',guide:'Công thức nhớ nhanh'};
const escapeHTML = (s) => String(s ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const validUrl = u => { try { const x=new URL(u); return x.protocol==='https:' ? x.href : ''; } catch { return ''; } };
let data=[], view='all', page=1, shuffled=false, order=new Map(), revealed=new Set(), progress={}, toastTimer;
let exam;
try { const saved=JSON.parse(localStorage.getItem('saa-keyword-progress-v1')||'{}'); if(saved && typeof saved==='object' && !Array.isArray(saved)) progress=saved; } catch {}
const perPage=12;
function toast(message) { $('toast').textContent=message; $('toast').hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>$('toast').hidden=true,2600); }
function save() { try { localStorage.setItem('saa-keyword-progress-v1',JSON.stringify(progress)); } catch { toast('Trình duyệt chưa cho lưu tiến độ. Tiến độ hiện tại vẫn dùng được trong phiên này.'); } }
function updateCounts(){
 const known=data.filter(q=>progress[q.id]==='known').length,review=data.filter(q=>progress[q.id]==='review').length;
 $('knownNav').textContent=known.toLocaleString('vi');$('reviewNav').textContent=review.toLocaleString('vi');$('flaggedNav').textContent=data.filter(q=>q.flag).length;$('totalNav').textContent=data.length.toLocaleString('vi');
 $('progress').max=data.length||1019;$('progress').value=known;$('knownCount').textContent=known.toLocaleString('vi');$('progressPercent').textContent=Math.round(100*known/(data.length||1))+'%';
}
function filtered(){
 const raw=$('search').value.trim(),idMatch=raw.match(/^#?(\d+)$/),tokens=normalize(raw).split(/\s+/).filter(Boolean),category=$('category').value,service=$('service').value;
 const result=data.filter(q=>{
  if(view==='review'&&progress[q.id]!=='review')return false;
  if(view==='known'&&progress[q.id]!=='known')return false;
  if(view==='flagged'&&!q.flag)return false;
  if(category&&q.category!==category)return false;
  if(service&&!q.services.includes(service))return false;
  return idMatch?q.id===Number(idMatch[1]):tokens.every(t=>q.search.includes(t));
 });
 if(shuffled)result.sort((a,b)=>(order.get(a.id)||0)-(order.get(b.id)||0));
 return result;
}
function renderCard(q){
 const e=escapeHTML,hidden=$('recall').checked&&!revealed.has(q.id),state=progress[q.id],correct=q.recommendedAnswer;
 const flag=q.flag?`<aside class="flag"><strong>⚑ Cần kiểm tra trước khi ghi nhớ</strong>${e(q.flag)}${(q.sourceUrls||[]).filter(validUrl).map((u,i)=>` <a href="${e(validUrl(u))}" target="_blank" rel="noopener noreferrer">AWS ${i+1} ↗</a>`).join('')}</aside>`:'';
 const answerLabel=q.flag?'PDF ghi':'Đáp án PDF';
 const content=hidden?`<button class="reveal" data-action="reveal" data-id="${q.id}">Bạn sẽ chọn gì? &nbsp; Hiện đáp án →</button>`:`${flag}<div class="card-content"><div class="answer-label">${answerLabel} <span class="answer-letter">${e(q.answer.split('').join(' + '))}</span>${correct?`<span>Đề xuất: ${e(correct.split('').join(' + '))}</span>`:''}${q.answer.length>1?'<span>· Chọn '+q.answer.length+'</span>':''}</div><h3>${e(q.choose)}</h3><p class="why">${e(q.why)}</p>${q.trap?`<p class="trap"><b>Nhớ thêm:</b> ${e(q.trap)}</p>`:''}</div><details><summary>Câu gốc & lựa chọn · PDF trang ${q.page}</summary><div class="original"><p>${e(q.question)}</p>${q.questionImage?`<img class="exam-source-image" src="${e(q.questionImage)}" alt="${e(q.questionImageAlt)}" loading="lazy">`:''}${Object.entries(q.options).map(([key,text])=>`<p class="option ${q.answer.includes(key)?'source-correct':''}"><b>${e(key)}.</b> ${e(text||'[Lựa chọn dạng hình; xem PDF gốc]')}</p>`).join('')}${q.sourceNote?`<p class="source-note">${e(q.sourceNote)}</p>`:''}<p class="source-note">Viền xanh = đáp án PDF.${q.flag?' Xem ghi chú bên trên trước khi ghi nhớ.':''}</p></div></details>`;
 return `<article class="card ${state==='known'?'is-known':''}" id="q${q.id}" aria-label="Câu ${q.id}"><div class="card-top"><span class="question-number">CÂU ${String(q.id).padStart(3,'0')}${q.flag?' · ⚑':''}</span><span class="category-pill">${e(labels[q.category]||q.category)}</span></div><div class="card-keywords">${q.keywords.map(k=>`<span class="keyword">${e(k)}</span>`).join('')}</div>${content}<div class="card-actions"><button class="${state==='review'?'selected review-selected':''}" data-action="review" data-id="${q.id}" aria-pressed="${state==='review'}">☆ &nbsp; ${state==='review'?'Cần ôn lại':'Ôn lại'}</button><button class="${state==='known'?'selected':''}" data-action="known" data-id="${q.id}" aria-pressed="${state==='known'}">✓ &nbsp; ${state==='known'?'Đã nhớ':'Đánh dấu đã nhớ'}</button></div></article>`;
}
function render(){
 updateCounts();
 document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.setAttribute('aria-current',b.dataset.view===view?'page':'false');});
 $('studyArea').hidden=view==='guide'||view==='exam';$('guideArea').hidden=view!=='guide';$('examArea').hidden=view!=='exam';
 document.querySelector('.hero').hidden=view==='exam';
 if(view==='exam'){exam?.render();return;}
 if(view==='guide')return;
 $('viewTitle').textContent=titles[view];$('flagNotice').hidden=view!=='flagged';
 const rows=filtered(),pages=Math.max(1,Math.ceil(rows.length/perPage));page=Math.min(page,pages);
 $('resultCount').textContent=rows.length.toLocaleString('vi')+' câu'+($('category').value||$('service').value||$('search').value?' phù hợp':'');
 const slice=rows.slice((page-1)*perPage,page*perPage);
 $('cards').innerHTML=slice.length?slice.map(renderCard).join(''):`<div class="empty"><h3>${view==='review'?'Chưa có câu cần ôn lại':view==='known'?'Chưa đánh dấu câu đã nhớ':'Không tìm thấy câu phù hợp'}</h3><p>${view==='review'?'Bấm “☆ Ôn lại” trên câu bạn muốn học kỹ hơn.':view==='known'?'Bấm “✓ Đánh dấu đã nhớ” sau khi bạn hiểu cách chọn.':'Thử keyword ngắn hơn hoặc bỏ bộ lọc chủ đề / dịch vụ.'}</p><button class="button" id="clearFilters">Xem tất cả câu</button></div>`;
 $('pageLabel').textContent=rows.length?`${(page-1)*perPage+1}–${Math.min(page*perPage,rows.length)} / ${rows.length.toLocaleString('vi')} · Trang ${page}/${pages}`:'0 câu';
 $('prev').disabled=page<=1;$('next').disabled=page>=pages;
}
function setView(v){view=v;page=1;revealed.clear();render();}
$('navigation').addEventListener('click',ev=>{const b=ev.target.closest('[data-view]');if(b)setView(b.dataset.view);});
$('search').addEventListener('input',()=>{page=1;render();});
for(const id of ['category','service'])$(id).addEventListener('change',()=>{page=1;revealed.clear();render();});
$('recall').addEventListener('change',()=>{revealed.clear();render();});
$('shuffle').addEventListener('click',()=>{shuffled=!shuffled;order=new Map(data.map(q=>[q.id,Math.random()]));page=1;revealed.clear();$('shuffle').textContent=shuffled?'↕  Theo số câu':'⤨  Trộn câu';render();});
$('cards').addEventListener('click',ev=>{
 if(ev.target.closest('#clearFilters')){$('search').value='';$('category').value='';$('service').value='';setView('all');return;}
 const b=ev.target.closest('[data-action]');if(!b)return;
 const id=Number(b.dataset.id),action=b.dataset.action;
 if(action==='reveal'){revealed.add(id);const card=b.closest('article');card.outerHTML=renderCard(data.find(q=>q.id===id));document.querySelector(`#q${id} summary`)?.focus({preventScroll:true});return;}
 progress[id]=progress[id]===action?'':action;save();const pos=window.scrollY;render();window.scrollTo(0,pos);document.querySelector(`#q${id} [data-action="${action}"]`)?.focus({preventScroll:true});
 toast(progress[id]==='known'?'Đã lưu vào các câu đã nhớ.':progress[id]==='review'?'Đã thêm vào các câu cần ôn lại.':'Đã bỏ đánh dấu.');
});
for(const [id,delta] of [['prev',-1],['next',1]])$(id).addEventListener('click',()=>{page+=delta;revealed.clear();render();$('studyArea').scrollIntoView({behavior:'auto',block:'start'});$('viewTitle').setAttribute('tabindex','-1');$('viewTitle').focus({preventScroll:true});});
$('aboutBtn').addEventListener('click',()=>$('about').showModal());$('closeAbout').addEventListener('click',()=>$('about').close());$('about').addEventListener('click',e=>{if(e.target===$('about')){const r=$('about').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('about').close();}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&view!=='exam'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!$('about').open){e.preventDefault();if(view==='guide')setView('all');$('search').focus();}});
window.addEventListener('storage',e=>{if(e.key==='saa-keyword-progress-v1'){try{progress=JSON.parse(e.newValue||'{}')||{};render();}catch{}}});
const guide=[
 ['S3 + SQL + ad-hoc + ít vận hành','Amazon Athena','Query trực tiếp dữ liệu trong S3; không dựng cluster chỉ để chạy các truy vấn đơn giản.','Athena'],
 ['Upload từ nhiều châu lục + mạng nhanh','S3 Transfer Acceleration + multipart','Đường truyền xa qua edge; multipart song song hóa upload lớn. Mạng yếu hoặc chuyển offline mới cân nhắc thiết bị.','Transfer Acceleration'],
 ['Shared files + Linux + nhiều EC2/AZ','Amazon EFS','File system NFS dùng chung; EBS gắn với một AZ. Windows SMB/AD thì xét FSx for Windows.','EFS'],
 ['Archive + hiếm đọc + cần ngay','S3 Glacier Instant Retrieval','Chữ “Glacier” chưa đủ để chọn: cần mili giây thì Instant; chấp nhận chờ thì xét Flexible hoặc Deep Archive.','Glacier'],
 ['RDS + chịu lỗi AZ + failover','Multi-AZ','Multi-AZ DB instance có standby không phục vụ đọc. DB cluster Multi-AZ là mô hình khác và có reader.','Multi-AZ'],
 ['RDS + nhiều SELECT + giảm tải đọc','Read replicas / cache','Replica để mở rộng đọc. Cache cho dữ liệu truy vấn lặp lại; kiểm tra yêu cầu về tính mới của dữ liệu.','read replica'],
 ['Burst traffic + tách worker + không mất việc','Amazon SQS','Queue giữ công việc trong lúc worker xử lý; scale consumer theo backlog, tránh để request đợi xử lý lâu.','SQS'],
 ['Một sự kiện → nhiều hệ thống độc lập','SNS + SQS cho từng subscriber','SNS fan-out; mỗi consumer có queue riêng để buffer, retry và scale độc lập.','SNS'],
 ['Thứ tự message + hạn chế trùng','SQS FIFO','Chú ý MessageGroupId và deduplication. Consumer vẫn cần idempotency cho tác động bên ngoài.','FIFO'],
 ['Private subnet → internet chủ động','NAT Gateway','NAT ở public subnet cho outbound IPv4; muốn chịu lỗi AZ, bố trí NAT theo từng AZ.','NAT gateway'],
 ['EC2 trong VPC → S3/DynamoDB riêng tư','Gateway endpoint','Truy cập hai dịch vụ này qua gateway endpoint, tránh vòng qua NAT. Các dịch vụ khác thường dùng interface endpoint.','gateway endpoint'],
 ['HTTP(S) + path/host routing','Application Load Balancer','ALB định tuyến lớp ứng dụng. TCP/UDP, static IP hay yêu cầu lớp 4 thì xét NLB.','Application Load Balancer'],
 ['Nội dung web toàn cầu + cache tại edge','Amazon CloudFront','CDN cache gần người dùng. Static anycast IP và tối ưu đường tới endpoint ứng dụng là bài toán Global Accelerator.','CloudFront'],
 ['Ai đã gọi API? + audit trail','AWS CloudTrail','CloudTrail ghi hoạt động API. CloudWatch theo dõi metrics/logs; AWS Config theo dõi cấu hình và compliance.','CloudTrail'],
 ['S3 + phát hiện dữ liệu nhạy cảm/PII','Amazon Macie','Phát hiện và phân loại dữ liệu nhạy cảm; việc tự xóa hoặc sửa quyền cần workflow bổ sung.','Macie'],
 ['Chỉ các tài khoản trong Organization','aws:PrincipalOrgID','Điều kiện trong resource policy nhận diện tổ chức, giảm việc cập nhật danh sách account thủ công.','PrincipalOrgID'],
 ['Job có thể gián đoạn + tối ưu compute cost','EC2 Spot','Phù hợp xử lý có checkpoint/retry. Nếu không thể gián đoạn, đừng chọn chỉ vì giá rẻ.','Spot'],
 ['RPO so với RTO','Mất bao nhiêu dữ liệu? / Dừng bao lâu?','RPO giới hạn khoảng dữ liệu có thể mất; RTO giới hạn thời gian phục hồi. Chọn DR theo cả hai.','RPO']
];
$('guideCards').innerHTML=guide.map((g,i)=>`<article class="guide-card"><span class="index">QUY TẮC ${String(i+1).padStart(2,'0')}</span><h3>${escapeHTML(g[0])}</h3><strong>→ ${escapeHTML(g[1])}</strong><p>${escapeHTML(g[2])}</p><button data-term="${escapeHTML(g[3])}">Ôn các câu liên quan ↗</button></article>`).join('');
$('guideCards').addEventListener('click',e=>{const b=e.target.closest('[data-term]');if(b){$('search').value=b.dataset.term;$('category').value='';$('service').value='';setView('all');$('studyArea').scrollIntoView();}});
async function init(){try{
 const rows=questions;
 if(!Array.isArray(rows)||!rows.length)throw new Error('Empty data');
 data=rows.map(q=>({...q,services:servicesFor(q),search:normalize([q.id,q.question,q.choose,q.why,...q.keywords,q.category,labels[q.category]].join(' '))}));
 for(const [key,label] of Object.entries(labels)){const count=data.filter(q=>q.category===key).length;if(count){const option=document.createElement('option');option.value=key;option.textContent=`${label} (${count})`;$('category').append(option);}}
 const serviceCounts=new Map();
 for(const q of data)for(const name of q.services)serviceCounts.set(name,(serviceCounts.get(name)||0)+1);
 $('service').replaceChildren(new Option('Tất cả dịch vụ',''));
 for(const [name,count] of [...serviceCounts].sort(([a],[b])=>a.localeCompare(b,'en'))){
  $('service').append(new Option(`${name} (${count})`,name));
 }
 exam=createExamUI({rows:data,labels,escapeHTML,toast});
 const hash=location.hash.match(/^#q?(\d+)$/);if(hash)$('search').value='#'+hash[1];
 if(location.hash==='#test'||(!hash&&exam.hasActiveAttempt()))view='exam';
 render();
 }catch(error){$('cards').innerHTML='<div class="empty"><h3>Chưa tải được bộ câu hỏi</h3><p>Kiểm tra kết nối rồi tải lại trang.</p><button class="button" id="retry">Thử lại</button></div>';$('resultCount').textContent='Lỗi tải dữ liệu';$('retry').addEventListener('click',init);}}
init();


}
