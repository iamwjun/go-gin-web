import mockjs from 'mockjs';

const explanations = mockjs.mock({
  'list|18': [
    {
      id: '@id',
      explanationId: '@id',
      belongUserId: '@id',
      explanation: '@cword(6, 18)',
      program: '@cword(6, 18)',
      customer: '@cword(6, 18)',
      productName: '@cword(6, 18)',
      productId: '@id',
      startTime: '@datetime',
      endTime: '@datetime',
      'status|+1': ['NOT_START', 'ING', 'END'],
      schemeLink: '@url',
      videoLink: '@url',
      aiPaperwork: '@cword(6, 18)',
      createdBy: '@cname',
      promptOriginalInput: '@cword(6, 18)',
      answerNumber: 5,
    },
  ],
});

export default {
  'POST /demo/page': (req: any, res: any) => {
    const { pageNumber = 1, pageSize = 10 } = req.body;

    setTimeout(() => {
      res.json({
        requestId: 'id',
        code: 0,
        message: '',
        success: true,
        data: {
          pageNumber,
          pageSize: 10,
          total: explanations.list.length,
          list: explanations.list.slice(
            pageNumber * pageSize - pageSize,
            pageNumber * pageSize,
          ),
        },
      });
    }, 300);
  },
  'POST /demo/add': (_req: any, res: any) => {
    res.json({
      requestId: 'id',
      code: 0,
      message: '成功',
      success: true,
    });
  },
  'POST /demo/update': (_req: any, res: any) => {
    res.json({
      requestId: 'id',
      code: 0,
      message: '成功',
      success: true,
    });
  },
  'POST /demo/delete': (_req: any, res: any) => {
    setTimeout(() => {
      res.json({
        requestId: 'id',
        code: 0,
        message: '成功',
        success: true,
      });
    }, 100);
  },
};
