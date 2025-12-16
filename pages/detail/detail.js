Page({
  data: {
    info: "等待数据..."
  },

  onLoad: function (options) {
    console.log("详情页收到:", options);

    // 把收到的参数拼成字符串显示
    this.setData({
      info: `ID: ${options.id}\n品牌: ${options.name}\n型号: ${options.product}`
    });
  }
})