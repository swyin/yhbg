// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env:cloud.DYNAMIC_CURRENT_ENV
})

// 云函数入口函数
exports.main = async (event, context) => {
  const result=await cloud.openapi.subscribeMessage.send({
    touser:event.openid,
    page:"pages/index/index",
    data:{
      thing1:{value:event.desc},
      date2:{value:event.time}
    },
    templateId:"pwLzuW2MigJtM6ngXpWXoFRpDjW6OZ4k_iTLuw7JZ1A"
  })
  console.log(result)
  return result
}