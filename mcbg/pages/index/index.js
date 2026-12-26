// pages/index/index.js
const app = getApp()
var util=require('../../utils/util.js')

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list:{}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.showShareMenu({
      withShareTicket:true,
      menus:['shareAppMessage','shareTimeline']
    })
    
    // app.getData(app.dataType.CHAPTER).then((data)=>{
    //   var arr=[]
    //   app.getData(app.dataType.JIE).then((data2)=>{
    //     data.forEach(element => {
    //       arr=arr.concat(element)
    //       data2.forEach(element2 => {
    //         if(element2.chapter==element.chapter){
    //           if(element.list==undefined){
    //             element.list=[element2]
    //           }else{
    //             element.list=element.list.concat(element2)
    //           }
    //         }
    //       });
    //     });
    //     this.setData({list:arr})
    //   })
    // })

    app.getData(app.dataType.CHAPTER).then((chapter)=>{
      app.getData(app.dataType.JIE).then((jie)=>{
        for (let i = 0; i < chapter.length; i++){
          var list=[]
          for (let j = 0; j < jie.length; j++){
            if(jie[j].chapter==chapter[i].chapter){
              list=list.concat(jie[j])
            }
          }
          chapter[i].list=list
        }
        this.setData({list:chapter})
      })
    })

    //云函数调用
    // wx.cloud.callFunction({
    //   name:"message",
    //   data:{}
    //   success:function(res){
    //     console.log(res.result)
    //   },
    // })
  },

  shouquan:function(e){
    wx.requestSubscribeMessage({
      tmplIds: ["pwLzuW2MigJtM6ngXpWXoFRpDjW6OZ4k_iTLuw7JZ1A"],
      success:function(res){
        console.log("授权成功",res)
      },
      fail:function(res){
        console.log("授权失败",res)
      }
    })
  },

  getOpenId:function(e){
    let that=this
    wx.cloud.callFunction({
      name:"getopenid",
      success:function(res){
        that.send(res.result.openid)
      }
    })
  },

  send:function(e){
    var date=util.formatTime(new Date())
    wx.cloud.callFunction({
      name:"sendMsg",
      data:{
        openid:e,
        desc:"fuck",
        time:date
      },
      success:function(res){
        console.log("搞掂",res)
      },
      fail:function(res){
        console.log("操蛋",res)
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },

  onClickPowerInfo(e) {
    const index = e.currentTarget.dataset.index
    const powerList = this.data.list
    powerList[index].showItem = !powerList[index].showItem
    this.setData({
      list:powerList
    })
  },

  jumpPage(e) {
    var data=e.currentTarget.dataset.data
    if(data.jie>100){
      wx.navigateTo({url: '../option/option?chapter='+data.chapter+'&type='+data.jie})
      return
    }

    var chapter=wx.getStorageSync(app.dataType.CHAPTER)
    for(var i=0;i<chapter.length;i++){
      if(chapter[i].chapter==data.chapter){
        data.chapter_name=chapter[i].chapter_name
        data.chapter_desc=chapter[i].desc
        break;
      }
    }
    wx.setStorageSync(app.dataType.DAN_JIE, data)
    wx.navigateTo({url: '../chapter/chapter'})
  },

})