var search_blog										= "tk-fsearch-blog",
	$search_blog									= $( "." + search_blog ),
	search_blog_top									= "search-top-blog",
	$search_blog_top								= $( "." + search_blog_top ),
	search_blog_btn									= "tk-search-blog-btn",
	li												= "search-li",
	result											= "result",
	search_html										= "search-blog-html";

if( typeof act_key_down !== "undefined" && $.isFunction( act_key_down ) )
	document.onkeydown 								= act_key_down;

$( "html, body" ).click( function( e ){
	if( e.target.classList[0] != search_blog && e.target.classList[0] != search_blog_btn )
		close_search_blog();
} );


$( "." + search_blog_btn ).on( "click", function( e ){
	if( mobile == 0 ){
		e.preventDefault();
		if( loading ) return;

		loading 									= true;
		var $this 									= $( this ),
			url										= $( "." + search_blog + "-" + result + " > li:first > a" ).attr( "href" );

		if( typeof url !== "undefined" ) redirect( event, url );
	}else{
        e.preventDefault();

		var $form 									= $( this ).closest( "form" ),
			val 									= $form.find( "input[name=\"k\"]" ).val().trim();

		if( val === "" ){
			alert( lang.err_empty_keyword );
			return;
		}

		$form.submit();
	}
} );

function close_search_blog( class_ ){
	( typeof class_ === "undefined" ? class_ = search_blog : "" );

	$class											= $( "." + class_ );

	if( typeof $class !== "undefined" && $class.length > 0 ){
		try{
			$( "." + class_ + "-" + result ).css( "display", hide ).html( "" );

			$class.val( "" );
		}catch( err ){}
	}
}

function act_key_down( e ){
	var key 										= ( window.event ? e.keyCode : e.which ),
		$this										= $( "." + li + "." + active ),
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
		else if( $search_blog_top.length > 0 && $search_blog_top.is( ":focus" ) )
			$search_blog_top.closest( "form" ).submit();
	}else{
		if( $search_blog_top.length > 0 && $search_blog_top.is( ":focus" ) )
			$search_blog_top.focus();
	}
}

$search_blog.keyup( function( e ){
	if( width < 992 ) return false;

	var key 										= ( window.event ? e.keyCode : e.which );

	if( ( e.ctrlKey && key == 86 ) || ( e.ctrlKey && key == 88 ) )
		ajax_blog_search( e );

	delay( function(){
		if( arr_except.indexOf( key ) == -1 )
			ajax_blog_search( e );
	}, 300 );
} );

function ajax_blog_search( e ){
	var class_										= e.target.classList[0],
		top_										= e.target.classList[1],
		$this										= $( "." + top_ ),
		$result										= $( "." + class_ + "-" + result );

	if( $this !== "undefined" && $this !== null && $this !== "" ){
		var key										= $this.val(),
			href									= $this.closest( "form" ).attr( "action" );

		$( "." + class_ ).html( "" );

		if( key != "" )
			$.get( href + "?k=" + key, function( kq ){
				$result.css( "display", show ).html( kq );
			} );
		else $result.css( "display", hide );
	}
}