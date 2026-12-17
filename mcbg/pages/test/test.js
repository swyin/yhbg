const app = getApp()
var util=require('../../utils/util.js')

Page
({
  data:
  {
    curBtnState:["default","default","default","default"],//按钮状态
    curNum:0,//当前题目索引
    isSelect:false,//当前已作答
    curArr:[],//当前所有题目列表
    curSelect:[],//当前选项
    isCorrect:true,//答对
    picSrc:""
  },

  onLoad:function(){
    wx.showShareMenu({
      withShareTicket:true,
      menus:['shareAppMessage','shareTimeline']
    })

    this.reset()
  },

  onShow:function(){
  },

  reset(){
    app.getData(app.dataType.INFO).then((data)=>{
      this.setData({
        curArr:util.shuffle(data),
        curBtnState:["default","default","default","default"],
        curNum:0,
        isSelect:false,
        isCorrect:true, 
      })
  
      this.setData({
        picSrc:app.picSrc+this.getCurId()+app.picType.JPG
      })
  
      this.setCurSelect()
    })
  },

  //点击选项
  onClick(e) 
  {
    var btnId=e.target.id
    if(this.data.isSelect)
    {
      var i=this.data.curSelect[btnId]
      var data=this.data.curArr[i]
      wx.navigateTo({url: '../logs/logs?id='+data.id})
      return
    }

    var arr=[]
    var c=true
    for(var i=0;i<4;i++)
    {
      if(this.data.curSelect[i]==this.data.curNum)
      {
        arr=arr.concat("primary")
      }
      else if((i==btnId)&&(this.data.curSelect[btnId]!=this.data.curNum))
      {
        arr=arr.concat("warn")
        c=false
      }
      else
      {
        arr=arr.concat("default")
      }
    }
    this.setData({curBtnState:arr,isSelect:true,isCorrect:c})
  },

  //点击下一题
  onClickNext(e) 
  {
    var len=this.data.curArr.length
    if(this.data.curNum+1>=len)
    {
      var that=this
      wx.showModal({title: '提示',
        content: '都被你刷完了，要重刷？',
        success: function (res) 
        {
          if (res.confirm) 
          {//这里是点击了确定以后
            that.reset()
          } 
          else 
          {//这里是点击了取消以后
          }
        }
      })
    }
    else
    {
      this.setData({
        isSelect:false,
        curNum:this.data.curNum+1,
        curBtnState:["default","default","default","default"]
      })

      this.setData({
        picSrc:app.picSrc+this.getCurId()+app.picType.JPG
      })

      this.setCurSelect()
    }
  },

  //设置当前选项
  setCurSelect()
  {
    var len=this.data.curArr.length
    var arr=[this.data.curNum]
    var i
    while(arr.length<4)
    {
      i=Math.floor(Math.random()*len)
      if(arr.indexOf(i)==-1)
      {
        arr=arr.concat(i)
      }
    }
    this.setData({curSelect:util.shuffle(arr)})
  },

  onClickPic:function(e){
    wx.previewImage({
      urls: [this.data.picSrc], //需要预览的图片http链接列表，注意是数组
      current: '', // 当前显示图片的http链接，默认是第一个
    })
  },

  getCurId:function(){
    return this.data.curArr[this.data.curNum].id
  }

})
