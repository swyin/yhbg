// app.js
var util=require('utils/util.js')

App({
  onLaunch() {
    // 展示本地存储能力
    // const logs = wx.getStorageSync('logs') || []
    // logs.unshift(Date.now())
    // wx.setStorageSync('logs', logs)

    // // 登录
    // wx.login({
    //   success: res => {
    //     // 发送 res.code 到后台换取 openId, sessionKey, unionId
    //   }
    // })

    wx.removeStorageSync(this.dataType.CHAPTER)
    wx.removeStorageSync(this.dataType.JIE)
    wx.removeStorageSync(this.dataType.INFO)
    wx.removeStorageSync(this.dataType.DAN_JIE)
    wx.removeStorageSync(this.dataType.TEST)

    //确认云开发环境
    // if (!wx.cloud) {
    //   console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    // } 
    // else {
    //   wx.cloud.init({
    //     env:"cloud1-5gkk03mm0d6f20f8",
    //     traceUser: true,
    //   })
    // }
  },

  globalData: {
    userInfo: null,
  },

  // picSrc:"cloud://cloud1-5gkk03mm0d6f20f8.636c-cloud1-5gkk03mm0d6f20f8-1306732772/pic/",

  picSrc:"https://raw.githubusercontent.com/swyin/yhbg/refs/heads/master/pic/",

  picType:{
    JPG:".jpg",
  },

  dataType:{
    CHAPTER:"chapter",
    JIE:"jie",
    INFO:"info",
    DAN_JIE:"dan_jie",
    TEST:"test"
  },

  //获取数据
  getData:function(type){
    return new Promise(function(resolve,reject){
      var data=wx.getStorageSync(type)
      if(data){
        resolve(data)
      }
      // wx.cloud.downloadFile({
      //   fileID: "cloud://cloud1-5gkk03mm0d6f20f8.636c-cloud1-5gkk03mm0d6f20f8-1306732772/data/"+type+".json",
      //   success:function(res){
      //     let arrayBuffer = wx.getFileSystemManager().readFileSync(res.tempFilePath,"utf-8")
      //     var str=util.formatStrCanJson(arrayBuffer)
      //     data=JSON.parse(str)
      //     wx.setStorageSync(type, data)
      //     resolve(data)
      //   }
      // })

      // data=util[type]
      // data.forEach(element => {
      //   for(let key in element){
      //     element[key]=util.formatStrCanJson(element[key])
      //   }
      // })
      // wx.setStorageSync(type, data)
      // resolve(data)

      var url='https://raw.githubusercontent.com/swyin/yhbg/refs/heads/master/data/'+type+".json"
      wx.request({
        url: url,
        method: 'GET',
        header: {
          'content-type': 'application/json' // 设置请求头
        },
        success(res) {
          wx.setStorageSync(type, res.data.list)
          resolve(res.data.list)
        },
        fail(err) {
          console.error('请求失败:', err); // 错误处理
        }
      })
    })
  },
  
})
