// 想讓賀卡帶上自己的照片或背景？在這裡登記。
//
// 試玩頁上「放上照片」「自己的圖當背景」只留在你自己的瀏覽器分頁裡，不會跟著賀卡連結走。
// 自己架一份的話，把圖檔放進 public/ 底下，再把路徑寫在這裡，它們就成了網站的一部分，
// 賀卡連結只需要記「第幾張」，收到的人打開就看得到。
//
//   BAKED_PHOTOS = ['photos/us.jpg', 'photos/cat.png']        → 會出現在「📷 相簿」那一盤
//   BAKED_BACKDROPS = [{ id: 'home', name: '我家客廳', src: 'backdrops/home.jpg' }]
//
// 注意：寫在這裡的圖會跟著你的網站公開，放之前想清楚。
export const BAKED_PHOTOS = [];
export const BAKED_BACKDROPS = [];
