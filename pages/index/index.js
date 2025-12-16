const { formatTime, sayHello, formatYearMonth } = require('../../utils/util.js');

Page({
  data: {
    goodsList: [],     // 存放学生列表
    page: 1,           // 当前页码
    pageSize: 10,      // 每页条数，必须和后端一致
    loading: false,    // 加载中标志，防止重复请求
    hasMore: true      // 是否还有更多数据
  },

  // 点击跳转详情
  gotoDetail(e) {
    const { id, name, product } = e.currentTarget.dataset;
    console.log("准备跳转:", name, product);
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}&name=${name}&product=${product}`
    });
  },

  // 页面加载
  onLoad() {
    // 测试用日志，跟页面无关
    const shoujipinp = ["苹果", "华为", "小米", "oppo", "vivo"];
    shoujipinp.forEach((v, i) => {
      console.log('坐标', i, '查看数组元素', v);
    });

    // 加载第一页数据
    this.loadStudents();
  },

  // 封装加载数据函数
  loadStudents() {
    if (!this.data.hasMore || this.data.loading) return;

    this.setData({ loading: true });

    wx.request({
      url: 'http://localhost:8080/studentlist', // 改成你电脑的 IP
      method: 'GET',
      data: {
        classID: 101,       // 班级ID
        page: this.data.page // 当前页
      },
      success: (res) => {
        if (res.statusCode === 200) {
          const newStudents = res.data.data || [];
          const hasMore = newStudents.length === this.data.pageSize;
          // 累加数据到 goodsList
          this.setData({
            goodsList: [...this.data.goodsList, ...newStudents],
            page: this.data.page + 1,
            hasMore
          });

          console.log('加载页码:', this.data.page - 1);
          console.log('本次返回数量:', newStudents.length);
          console.log('当前列表长度:', this.data.goodsList.length);

        } else {
          wx.showToast({ title: '加载失败', icon: 'none' });
          console.error('返回状态码异常:', res.statusCode);
        }

        // 调试工具函数
        sayHello();
        const now = new Date();
        console.log('当前时间:', formatTime(now));
        console.log('当前年月:', formatYearMonth(now));
      },
      fail: (err) => {
        console.error('网络请求失败:', err);
        wx.showToast({ title: '请求失败', icon: 'none' });
      },
      complete: () => {
        this.setData({ loading: false });
      }
    });
  },

  // 页面滚动到底部触发
  onReachBottom() {
    console.log('滚动到底部，加载下一页');
    this.loadStudents();
  }
});
