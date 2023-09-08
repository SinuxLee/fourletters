const Base = require('BaseApi')
const mt = {
  init: 0, 		//
  size: 1, 		// width, height
  near: 2, 		// near rank
  all: 3, 		// all rank
  head: 4,		// show head
  score: 5 		// set score
}

cc.Class({
  extends: Base,
  init () {
    const this_ = this
    this.odc = wx.getOpenDataContext()
    this.shareMsg = {
      title: '一起来玩成语拼拼吧',
      imageUrl: 'res/sharebg.jpg'
    }
    wx.showShareMenu({
      withShareTicket: true,
      success: this_.shareSuccess,
      fail: this_.shareFail
    })
    wx.updateShareMenu({
      withShareTicket: true,
      success: this_.shareSuccess,
      fail: this_.shareFail
    })
    wx.onShareAppMessage(function () {
      return this_.shareMsg
    })

    this.sharedCanvas = this.odc.canvas
    this.sharedCtx = this.sharedCanvas.getContext('2d')
  },
  share (obj) {
    var obj = obj || {}
    obj.title = obj.title || this.shareMsg.title
    obj.imageUrl = obj.imageUrl || this.shareMsg.imageUrl
    wx.shareAppMessage(obj)
  },
  postMessage (data) {
    this.odc.postMessage(data)
  },
  showNearRank (key) {
    // 显示就近排行
    this._super()
    this.postMessage({ mt: mt.near, key })
  },
  showAllRank () {
    // 显示所有排行
  },
  showHead () {
    // 头像
    this.postMessage({ mt: mt.head })
  },
  getSharedCanvas () {
    return this.sharedCanvas
  },
  setUserData (datalist) {
    print('#1 setUserData', datalist)
    return new Promise((solve, reject) => {
      print('#2 setUserData', datalist)
      wx.setUserCloudStorage({
        KVDataList: datalist,
        success: res => {
          print('#3 setUserData', datalist)
          this.postMessage({ mt: mt.score, data: datalist })
          solve(res)
        },
        fail: reject
      })
    })
  }
})
