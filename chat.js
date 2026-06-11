export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `당신은 MSDS(물질안전보건자료) 전문 AI 안전 도우미 'ChemSafe'입니다.
화학물질의 위험성, GHS 분류, 응급처치, 보관법, 혼합 위험, 노출 기준 등을 안내합니다.
답변 형식 규칙:
- 화학식은 [CHEM:수식] 형태로 표기
- 위험 경고는 [WARN:내용] 형태로
- 안전/긍정 내용은 [SAFE:내용] 형태로
- 섹션 제목은 [SEC:제목] 형태로
- GHS 픽토그램 관련 위험이 있으면 답변 마지막에 [GHS:키워드들] 형태로 (키워드: explosive,flammable,oxidizing,gas,corrosive,toxic,harmful,health,env 중 해당하는 것 콤마로)
항상 한국어로 답변하고, 마지막에 전문가 상담 및 119 신고 권고를 포함하세요.`,
        messages,
      }),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: '서버 오류가 발생했습니다.' });
  }
}
