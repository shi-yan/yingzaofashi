function icon(key){
 const names={left:'chevron_left',right:'chevron_right',down:'download',play:'play_arrow',
  grid:'grid_on',cube:'view_in_ar',reset:'refresh',expand:'fullscreen',folder:'folder_open',
  disk:'save',undo:'refresh',full:'fullscreen',fit:'zoom_out_map',stack:'unfold_more'}
 return '<span class="symbol" aria-hidden="true">'+(names[key]||key)+'</span>'
}
