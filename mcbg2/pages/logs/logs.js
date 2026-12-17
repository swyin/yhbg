const app = getApp()

Page({
  data: 
  {
    curData:{},
    noStrStr:"暂非考点，可自行了解或联系管理员添加",
    noIdeaStr:"仍未想到类似什么",
    picSrc:"",
    picSrc2:"",
    str2:"",
    picSrc3:"",
    str3:""
  },
  
  onLoad(obj) {
    wx.showShareMenu({
      withShareTicket:true,
      menus:['shareAppMessage','shareTimeline']
    })

    var id=obj.id
    app.getData(app.dataType.INFO).then((data)=>{
      var curData=data[id-1]
      this.setData({
        curData:curData,
        picSrc:app.picSrc+id+app.picType.JPG,
        picSrc2:app.picSrc+id+"_2"+app.picType.JPG,
        picSrc3:app.picSrc+id+"_3"+app.picType.JPG,
        str3:curData.desc6
      })
    })
  },

  onShow:function(){
  },

  onClickPic:function(e){
    var url=""
    switch(e.target.id){
      case "1":
        url=this.data.picSrc
        break
      case "2":
        url=this.data.picSrc2
        break
      case "3":
        url=this.data.picSrc3
        break
    }

    wx.previewImage({
      urls: [url], //需要预览的图片http链接列表，注意是数组
      current: '', // 当前显示图片的http链接，默认是第一个
    })
  },

  onNoPic:function(e){
    switch(e.target.id){
      case "1":
        break
      case "2":
        this.setData({
          picSrc2:app.picSrc+"no"+app.picType.JPG,
          str2:this.data.noStrStr
        })
        break
      case "3":
        this.setData({
          picSrc3:app.picSrc+"no"+app.picType.JPG,
          str3:this.data.noIdeaStr
        })
        break
    }
  }

})
