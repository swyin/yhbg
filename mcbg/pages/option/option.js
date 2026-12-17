// pages/option/option.js
const app=getApp()
var util=require('../../utils/util.js')

Page({

  /**
   * 页面的初始数据
   */
  data: {
    curArr:[],//题目列表
    curNum:0,//当前题目索引
    curSelect:[],//当前选项列表
    showNext:false,//显示下一题按钮
    trueNum:0,//正确答案个数
    selectTrueNum:0,//已选正确答案个数
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.showShareMenu({
      withShareTicket:true,
      menus:['shareAppMessage','shareTimeline']
    })

    app.getData(app.dataType.TEST).then((data)=>{
      var arr=[]
      data.forEach(element => {
        if(element.chapter==options.chapter&&element.type==options.type){
          arr=arr.concat(element)
        }
      });
      arr=util.shuffle(arr)
      this.setData({curArr:arr})

      this.createSelect()
    })
  },

  createSelect:function(){
    var curQuestion=this.data.curArr[this.data.curNum]
    var curSelect=curQuestion.option.split("@#")
    var obj
    var trueNum=0
    var arr=[]
    curSelect.forEach(element => {
      obj={}
      if(element.indexOf("@!")!=-1){
        obj.answer=true
        trueNum=trueNum+1
      }
      else{
        obj.answer=false
      }
      element=element.replace("@!","")
      obj.name=element
      obj.status="default"
      obj.isSelect=false
      arr=arr.concat(obj)
    })
    arr=util.shuffle(arr)
    this.setData({curSelect:arr,trueNum:trueNum,selectTrueNum:0,showNext:false})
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

  onClickBtn:function(e){
    if(this.data.showNext){
      return
    }

    var id=e.currentTarget.id
    var item=this.data.curSelect[id]
    if(item.isSelect){
      return
    }
    
    item.isSelect=true
    var curSelect
    var selectTrueNum=0
    if(item.answer==true&&this.data.trueNum>1&&this.data.selectTrueNum+1<this.data.trueNum){
      item.status="primary"
      selectTrueNum=this.data.selectTrueNum+1
      curSelect=this.data.curSelect
      this.setData({curSelect:curSelect,selectTrueNum:selectTrueNum})
      return
    }

    if(item.answer){
      selectTrueNum=this.data.selectTrueNum+1
      item.status="primary"
    }
    else{
      item.status="warn"
      this.data.curSelect.forEach(element => {
        if(element.answer){
          element.status="primary"
        }
      });
    }
    curSelect=this.data.curSelect
    this.setData({curSelect:curSelect,showNext:true,selectTrueNum:selectTrueNum})
  },

  onClickNext:function(e){
    var curNum=this.data.curNum+1
    if(curNum>=this.data.curArr.length){
      var that=this
      wx.showModal({
        title: '提示',
        content: '都被你刷完了，要重刷？',
        success: function (res) {
          if (res.confirm) {//这里是点击了确定以后
            var arr=that.data.curArr
            arr=util.shuffle(arr)
            that.setData({curArr:arr,curNum:0})
            that.createSelect()
          } 
          else {//这里是点击了取消以后
          }
        }
      })
      return
    }

    this.setData({curNum:curNum})
    this.createSelect()
  },

})