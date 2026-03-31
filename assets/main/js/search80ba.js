var search											= "tk-fsearch",
	$search											= $( "." + search ),
	search_top										= "search-top",
	$search_top										= $( "." + search_top ),
	search_btn										= "tk-search-btn",
	search_li										= "search-li",
	search_result									= "result",
	search_show										= "search-html",
	width											= $( window ).width(),
	arr_except 										= [ 0, 13, 17, 27, 37, 38, 39, 40 ];

if( typeof act_keydown !== "undefined" && $.isFunction( act_keydown ) )
	document.onkeydown 								= act_keydown;

$( "html, body" ).click( function( e ){
	if( e.target.classList[0] != search && e.target.classList[0] != search_btn )
		close_search();
} );

$( "." + search_btn ).on( "click", function( e ){
	e.preventDefault();
	if( loading ) return;

	loading 										= true;
	var $this 										= $( this ),
		url											= $( "." + search + "-" + search_result + " > li:first > a" ).attr( "href" );

	if( typeof url !== "undefined" )
		redirect( event, url );
} );

function close_search( class_ ){
	( typeof class_ === "undefined" ? class_ = search : "" );

	$class											= $( "." + class_ );

	if( typeof $class !== "undefined" && $class.length > 0 ){
		try{
			$( "." + class_ + "-" + search_result ).css( "display", hide ).html( "" );

			$class.val( "" );
		}catch( err ){}
	}
}

function act_keydown( e ){
	var key 										= ( window.event ? e.keyCode : e.which ),
		$this										= $( "." + search_li + ".active" ),
		url_e 										= $this.find( "a" ).attr( "href" ),
		next										= $this.next(),
		prev										= $this.prev();

	if( key == 27 )
		close_search();
	else if( key == 40 )
		next.focus().addClass( active ).siblings().removeClass( active );
	else if( key == 38 )
		prev.focus().addClass( active ).siblings().removeClass( active );
	else if( key == 13 ){
		e.preventDefault();

		if( typeof url_e !== "undefined" && url_e !== "" )
			window.location.href 					= url_e;
		else if( $search_top.length > 0 && $search_top.is( ":focus" ) )
			$search_top.closest( "form" ).submit();
	}else{
		if( $search_top.length > 0 && $search_top.is( ":focus" ) )
			$search_top.focus();
	}
}

$search.keyup( function( e ){
	if( width < 992 )
		return false;

	var key 										= ( window.event ? e.keyCode : e.which );

	if( ( e.ctrlKey && key == 86 ) || ( e.ctrlKey && key == 88 ) )
		ajax_search( e );

	delay( function(){
		if( arr_except.indexOf( key ) == -1 )
			ajax_search( e );
	}, 300 );
} );

function ajax_search( e ){
	var class_										= e.target.classList[0],
		result										= e.target.classList[1],
		$this										= $( "." + result ),
		$result										= $( "." + search_show );

	if( $this !== "undefined" && $this !== null && $this !== "" ){
		var key										= $this.val(),
			href									= $this.closest( "form" ).attr( "action" );

		$( "." + class_ ).html( "" );

		if( key != "" )
			$.get( href + "?k=" + key, function( kq ){ $result.css( "display", show ).html( kq ) } );
		else $result.css( "display", hide );
	}
}