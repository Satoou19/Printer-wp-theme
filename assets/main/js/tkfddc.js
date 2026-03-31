var page											= 1,
	loading											= false,
	hide											= "none",
	hidden_											= "hidden",
	is_hide											= "is-hidden",
	show											= "block",
	active											= "active",
	auto											= "auto",
	tooltip											= "[data-bs-toggle=\"tooltip\"]",
	more											= "tk-more",
	btn_more										= "tk-btn-more",
	map												= "tk-map",
	paginate										= "tk-paginate",
	load											= "tk-load",
	body_load										= "body-load",
	checkout_load									= "checkout-load",
	tab_content										= "myTabContent",
	div_left										= "theiaStickySidebar",
	modal											= "tkModal",
	modal_xl										= "modal-xl",
	modal_lg										= "modal-lg",
	modal_sm										= "modal-sm",
	modal_top										= "top";
	input_number									= "tk-number",
	select2											= "tk-select2",
	detail_swiper									= "tk-swiper",
	detail											= "tk-detail",
	my_tab											= "myTab",
	except											= "except",
	collapse_div									= "collapse-div",
	//select2_except								= ".tk-manu-parent, .tk-manu-child, .tk-model",
	toggle_list										= "toggle-list",
	toggle_item										= "toggle-item",
	toggle_btn										= "toggle-btn",
	sticky_filter									= "tk-sticky-filter",
	table_quote										= "tk-table-quote",
	is_fixed										= "is-fixed",
	remove_load										= "remove_loading",
	is_price										= "is_price",
	toc_box											= "tk_seo",
	toc_title										= "main-toc",
	toc_table										= "tableOfContents",
	header_top										= 80;

var delay 											= ( function(){
	var timer 										= 0;

	return function( callback, ms ){
		clearTimeout( timer );

		timer 										= setTimeout( callback, ms );
	};
} )();

	//OPEN TAB CONTENT URL
( function(){
	var hash 										= window.location.hash;

	if( hash ){
		var tabTrigger 								= document.querySelector( "[data-bs-target=\"" + hash + "\"]" );

		if( tabTrigger ){
			var tab 								= new bootstrap.Tab( tabTrigger );

			tab.show();
		}
	}
} )();

if( "scrollRestoration" in history )
	history.scrollRestoration 						= "manual";

$( document ).ready( function(){
	if( mobile == 0 ){
			//AUTO SCROLL TO HASH, NOT HASH AUTO TOP PAGE
		var hash 									= window.location.hash;

		if( hash )
			setTimeout( function(){ $( "html, body" ).animate( { scrollTop: $( "#" + my_tab ).offset().top - 120 }, 100 ); }, 50 );
		else window.scrollTo( 0, 0 );

			//ZOOM IMG
		$( "." + detail + " img" ).on( "click", function(){
			if( $( this ).closest( "." + detail ).hasClass( except ) ) return;

			act_zoom_img( this );
		} );
	}

		//CHANGE URL TAB CLICK
    $( "#" + my_tab + " button" ).on( "click", function(){
        var target 									= $( this ).attr( "data-bs-target" );
        window.location.hash 						= target;

		$( "html, body" ).animate( { scrollTop: $( "#" + my_tab ).offset().top - 120 }, 100 );
    } );

	act_only_number( "." + input_number );

		//TOOLTIP
	var arr_tooltip 								= document.querySelectorAll( tooltip );

	arr_tooltip.forEach( function( e ){
		new bootstrap.Tooltip( e );
	} );

		//SHOW CART & PRINT
	if( typeof cart === "function" ) cart();
	if( typeof print_ === "function" ) print_();

	$( "#category-active-four > li > a > i, #tk-cat-hover-header > ul > li > a > i, #category-active-menu > li > a > i" ).on( "click", function( event ){
		event.preventDefault();
	} );

		//MORE
	if( $( "." +  more ).length > 0 && $( "." +  btn_more ).length > 0 ){
		var $class									= $( "." +  more ),
			$btn									= $( "." +  btn_more ),
			height									= $class.height(),
			left_height								= ( $( "." + div_left ).length > 0 ? $( "." + div_left ).outerHeight() : 0 ),
			max_height								= $class.attr( "atr-px" ),
			bypass									= $class.attr( "atr-bypass" ),
			bypass									= ( parseInt( bypass, 10 ) === 1 ? 1 : 0 ),
			max_height								= ( $.isNumeric( max_height ) == false ? 500 : max_height ),
			max_height								= ( mobile == 0 && bypass == 0 && left_height > 0 && left_height > max_height ? ( left_height - 200 ) : max_height );

		if( height > max_height ){
			$class.css( "height", max_height );
			$btn.css( "display", show );
		}
	}

	$( "." + btn_more ).click( function(){
		var $class									= $( "." +  more ),
			$btn									= $( "." +  btn_more );

		$class.css( "height", auto );
		$btn.css( "display", hide );
	} );

	$( "." + paginate + " a" ).on( "click", function( e ){
		e.preventDefault();
		page++;

		if( loading ) return;

		loading 									= true;
		var $this 									= $( this ),
			url										= $this.attr( "url" ),
			alias									= $this.attr( "alias" ),
			query									= $this.attr( "query" ),
			$load									= $( "." + load );

		$load.css( "display", show ).next().css( "opacity", "0.5" );

		$.ajax( {
			url: url,
			method: "GET",
			data: { alias, query, page },
			success: function( kq ){
				kq 									= JSON.parse( kq );
				loading 							= false,
				$div								= $( "#" + tab_content + " .row > div:last" ),
				$div_order							= $( "#" + tab_content + " .order:last" );

				( $div_order.length > 0 ? $div_order.after( kq.html ) : ( $div.length > 0 ? $div.after( kq.html ) : "" ) );
				$this.html( kq.btn );
				$load.css( "display", hide ).next().css( "opacity", "1" );
				( kq.still <= 0 ? $this.css( "display" , hide ) : "" );
			},
			error: function(){ alert( lang.err_load_data ) }
		} );
	} );

		//NICE SELECT
	$( "." + select2 ).niceSelect( "destroy" );
	act_select2();

		//DATE
	var input_date 									= document.getElementById( "rangeInput" ),
		btn_date									= document.getElementById( "openCalendar" );

	if( input_date ){
		var	start 									= input_date.getAttribute( "data-start" ),
			end										= input_date.getAttribute( "data-end" ),
			url										= input_date.getAttribute( "data-url" ),
			btn_paginate							= $( "." + paginate + " a" ),
			$load									= $( "." + load ),
			fp 										= flatpickr( input_date, {
			mode: "range",
			dateFormat: "d-m-Y",
			defaultDate: [start, end],
			allowInput: true,
			locale: { rangeSeparator: " → " },
			onChange: function( list_date, str_date, instance ){
				if( list_date.length === 2 && url != "" ){
					if( loading ) return;

					loading 						= true;
					$load.css( "display", show ).next().css( "opacity", "0.5" );

					$.ajax( {
						url: url,
						method: "GET",
						data: { str_date },
						success: function( kq ){
							kq 						= JSON.parse( kq );
							loading 				= false;

							$( "#" + tab_content ).html( kq.html );
							btn_paginate.html( kq.btn );
							$load.css( "display", hide ).next().css( "opacity", "1" );
							console.log( kq );
							console.log( kq.still );
							( kq.still <= 0 ? btn_paginate.css( "display" , hide ) : btn_paginate.css( "display" , show ) );
						},
						error: function(){ alert( lang.err_load_data ) }
					} )
				}
			}
		} );
	}
	if( btn_date ){
		btn_date.onclick 							= function( e ){
			e.preventDefault();
			fp.open();
		};
	}

		//DETAIL SWIPER
	if( $( "." + detail_swiper ).length > 0 ){
		swiper										= "." + detail_swiper,
		effect										= ( $( "." + detail_swiper ).hasClass( "cube" ) ? "cube" : ( $( "." + detail_swiper ).hasClass( "coverflow" ) ? "coverflow" : ( $( "." + detail_swiper ).hasClass( "cards" ) ? "cards" : "" ) ) ),
		options										= {
			slidesPerView: 1,
			spaceBetween: 12,
			effect: effect,
			loop: true,
			speed: 2500,
			autoplay: { delay: 5000 },
			breakpoints: {
				0: { slidesPerView: 1, spaceBetween: 12 },
				320: { slidesPerView: 1, spaceBetween: 12 },
				480: { slidesPerView: 1, spaceBetween: 12 },
				640: { slidesPerView: 1, spaceBetween: 12 },
				840: { slidesPerView: 1, spaceBetween: 12 },
				1140: { slidesPerView: 1, spaceBetween: 12 }
			}
		};

		new Swiper( swiper, options );
	}

		//ALERT FILTER MANU
	$( "#model_filter" ).on( "submit", function( e ){
		e.preventDefault();

		var top										= 1,
			val 									= $( this ).find( "select:first" ).val(),
			size									= "default",
			title									= lang.err_error_occurred,
			html									= lang.err_select_category;

		if( val === "" )
			act_show_modal( size, title, html, top );
		else this.submit();
	} );

		//TOGGLE LIST
	act_toggle_list( "." + toggle_list, "." + toggle_btn );

		//LOADING URL CLICK
	$( document ).on( "click", "." + remove_load, function( e ){
		e.preventDefault();

		if( is_process ) return;
		is_process 									= true;

		var url										= $( this ).attr( "href" ),
			$load									= $( "." + body_load );


		$load.css( "display", show );
		$( "body" ).css( "opacity", "0.5" );

		window.location.href 						= url;
	} );

		//TOC MENU SHOW HIDE
	var tocBox   									= document.getElementById( toc_box ),
		tocTitle 									= document.getElementById( toc_title );

	if ( !tocBox || !tocTitle ) return;

	var nodes 										= tocBox.getElementsByTagName( "*" ),
		tocItems 									= [];

    for( var i = 0; i < nodes.length; i++ ){
        if( nodes[i].getAttribute( "name" ) === toc_table && nodes[i].id !== toc_title )
            tocItems.push( nodes[i] );
    }

    tocTitle.onclick 								= function(){
        var isOpen 									= tocBox.className.indexOf( "toc-open" ) !== -1;

        if( isOpen )
            tocBox.className 						= tocBox.className.replace( " toc-open", "" );
        else tocBox.className 						+= " toc-open";
    };

		//TOC VIEW MORE WHEN URL #
	if( window.location.hash ){
		var hash									= window.location.hash.replace( "#", "" ),
			target									= null;

			// OPEN MORE
		if( $( "." + more ).length > 0 && $( "." + btn_more ).length > 0 ){
			$( "." + more ).css( "height", auto );
			$( "." + btn_more ).css( "display", hide );
		}

			//OPEN TOC
		if( tocBox && tocBox.className.indexOf( "toc-open" ) === -1 )
			tocBox.className 						+= " toc-open";

			//FIND TARGET BY ID
		target										= document.getElementById( hash );

			//IF NOT FOUND → FIND BY NAME
		if( !target ){
			var allNodes							= document.getElementsByTagName( "*" );

			for( var j = 0; j < allNodes.length; j++ ){
				if( allNodes[j].getAttribute( "name" ) === hash ){
					target							= allNodes[j];

					break;
				}
			}
		}

			// SCROLL
		if( target ){
			setTimeout( function(){
				var top								= 0,
					el								= target;

				while( el ){
					top								+= el.offsetTop;
					el								= el.offsetParent;
				}

				top									= ( top - 80 );
				window.scrollTo( 0, top );
			}, 300 );
		}
	}
} );

function act_select2( name = "" ){
	var name										= ( name == "" ? select2 : name ),
		$select										= $( "." + name );

	if( !$select.length )
		return;

	if( $select.length )
		$select.select2( { width: "100%" } );
}

function redirect( e, link_, target = "_self" ){
	e.preventDefault();

	window.open( link_, target );
}

function act_select( e, class_ ){
	e.preventDefault();

	var $class										= $( "." + class_ );

	if( $class.length > 0 ){
		var val										= $class.val(),
			url										= $class.attr( "url" ),
			query									= $class.attr( "query" ),
			query									= ( query !== "undefined" && query == "&" ? "&" : "?" ),
			name									= $class.attr( "qname" ),
			navigation								= $class.attr( "navigate" ),
			navigation								= ( navigation !== "undefined" && navigation == 1 ? 1 : 0 ),
			url										= url + ( val != "" ? query + name + "=" + val : "" );

		if( navigation == 1 )
			redirect( event, url );
	}
}

function act_ajax_select( e, class_, have_redirect = 0 ){
	e.preventDefault();

	if( is_process ) return false;

	is_process 										= true;
	var $load										= $( "." + body_load ),
		$class										= $( "." + class_ ),
		have_redirect								= ( have_redirect > 1 ? 0 : have_redirect );

	$load.css( "display", show );
	$( "body" ).css( "opacity", "0.5" );

	if( $class.length > 0 ){
		var val										= $class.val(),
			url										= $class.attr( "url" ),
			dot										= $class.attr( "dot" ),
			alias									= $class.attr( "alias" ),
			alias_e									= $class.find( "option:selected" ).attr( "alias" ),
			query									= $class.attr( "query" ),
			query_char								= $class.attr( "query_char" ),
			opt 									= ( $class.attr( "opt" ) === "1" ? 1 : 0 ); //DK OPTION

		if( have_redirect == 1 ){
			url 									= url + ( typeof alias !== "undefined" && alias !== "" ? alias + "/" : "" ) + ( typeof alias_e !== "undefined" && alias_e !== "" ? alias_e : "" ) + ( typeof dot !== "undefined" && dot !== "" ? dot : "" );

			if( typeof query !== "undefined" && query !== "" ){
				query_char							= ( typeof query_char !== "undefined" && query_char !== "" ? ( query_char == "&" ? query_char : "?" ) : "?" );
				url									= url + ( val != "" ? query_char + query + "=" : "" ) + val;
			}

			redirect( event, url );
		}

		$.get( url, { val, opt } ).done( function( kq ){
			$load.css( "display", hide );
			$( "body" ).css( "opacity", "1" );

			kq 										= JSON.parse( kq );

			$.each( kq, function( k, v ){
				$( "." + k ).html( v );
			} );
		} ).fail( function( err ){
			console.error( err );
		} ).always( function(){
			is_process 								= false;
		} );
	}else is_process 								= false;
}

function act_select_search( e, class_ ){
	e.preventDefault();

	if( is_process ) return false;

	is_process 										= true;
	var $load										= $( "." + body_load ),
		$class										= $( "." + class_ );

	$load.css( "display", show );
	$( "body" ).css( "opacity", "0.5" );

	if( $class.length > 0 ){
		var val										= $class.val(),
			val										= ( val > 2 ? 1 : val );

		if( val == 1 )
			redirect( event, baseurl );
		else if( val == 2 )
			redirect( event, baseurl + lang.url_manu );
	}
}

function act_ajax_check( e, class_ ){
	if( is_process ) return false;

	is_process 										= true;
	var $load										= $( "." + body_load ),
		$class										= $( "input[class=\"" + class_ + "\"]:checked" );

	$load.css( "display", show );
	$( "body" ).css( "opacity", "0.5" );

	if( $class.length > 0 ){
		var val										= $class.val();
			url										= $class.attr( "url" ),
			opt										= $class.attr( "opt" ),
			opt										= ( /^\d+$/.test( opt ) ? parseInt( opt, 10 ) : opt ); //DK OPTION

		$.get( url, { val, opt } ).done( function( kq ){
			$load.css( "display", hide );
			$( "body" ).css( "opacity", "1" );

			kq 										= JSON.parse( kq );

			$.each( kq, function( k, v ){
				$( "." + k ).html( v );
			} );
		} ).fail( function( err ){
			console.error( err );
		} ).always( function(){
			is_process 								= false;
		} );
	}else is_process 								= false;
}

function act_map( e, class_ ){
	e.preventDefault();

	var $class										= $( "." + class_ ),
		$map 										= $( "." + map );

	if( $class.length > 0 ){
		$( ".div-" + map ).removeClass( active );
		$map.removeClass( active );
		$class.addClass( active );
		$( ".div-" + class_ ).addClass( active );
	}
}

function act_ytb( e, class_ ){
	e.preventDefault();

	var $class										= $( "." + class_ );

	if( $class.length > 0 ){
		var title									= $class.attr( "title" ),
			div										= $class.parents( "div:eq(1)" ),
			html 									= div.clone().removeClass( hide ),
			size									= "xl";

		act_show_modal( size, title, html );
	}
}

function act_pop( e, id ){
	e.preventDefault();

	if( is_process ) return false;

	is_process 										= true;
	var $load										= $( "." + body_load );

	$load.css( "display", show );
	$( "body" ).css( "opacity", "0.5" );

	if( $.isNumeric( id ) && id > 0 ){
		$.get( baseurl + "quickview", { id } ).done( function( kq ){
			$load.css( "display", hide );
			$( "body" ).css( "opacity", "1" );

			kq 										= JSON.parse( kq );
			size									= "xl",
			title									= kq.title,
			html									= kq.html;

			act_show_modal( size, title, html );
		} ).fail( function( err ){
			console.error( err );
		} ).always( function(){
			is_process 								= false;
		} );
	}else is_process 								= false;
}

function act_form( url, data, method = "POST" ){
    var	method										= ( method.toUpperCase() == "POST" ? "POST" : "GET" ),
		form 										= $( "<form>", { method, action: url } );

    $.each( data, function( key, value ){
        $( "<input>", { type: "hidden", name: key, value: value } ).appendTo( form );
    } );

    $( form ).appendTo( "body" ).submit();
}

function act_only_number( selector ){
    $( document ).on( "keypress", selector, function( e ){
        var charCode 								= ( e.which ? e.which : e.keyCode );

        if( charCode < 48 || charCode > 57 )
            e.preventDefault();
    } );

    $( document ).on( "input", selector, function(){
        var val 									= $( this ).val();

        $( this ).val( val.replace(/\D/g, "" ) );
    } );
}

function act_modal( e, class_ ){
	if( e ) e.preventDefault();

	if( is_process ) return false;

	is_process 										= true;
	var $class										= $( "." + class_ ),
		url											= $class.attr( "url" ),
		$load										= $( "." + checkout_load );

	if( $class.length > 0 && url != "" ){
		$load.css( "display", show ).next().css( "opacity", "0.5" );

		$.get( url ).done( function( kq ){
			kq										= jQuery.parseJSON( kq ),
			flag									= ( typeof kq.flag != "undefined" ? parseInt( kq.flag ) : 0 ),
			size									= ( typeof kq.size != "undefined" && kq.size != "" ? kq.size : "xl" ),
			title									= ( typeof kq.title != "undefined" ? kq.title : "" ),
			html									= ( typeof kq.body != "undefined" ? kq.body : "" );

			switch( flag ){
				case 1:
					act_show_modal( size, title, html, top );
					break;

				case 2:
					location.reload();
					break;

				default:
					break;
			}
		} ).fail( function( err ){
			console.error( err );
		} ).always( function(){
			$load.css( "display", hide ).next().css( "opacity", 1 );

			is_process 								= false;
		} );
	}
}

function act_zoom_img( img ){
	var el 											= ( img.jquery ? img[0] : img ),
		src											= el.src,
		title 										= el.alt,
		width 										= el.naturalWidth,
		size										= ( width > 1140 ? "xl" : ( width > 800 ? "lg" : ( width < 300 ? "sm" : "default" ) ) ),
		html										= "<div class=\"col-12 text-center\"><img src=\"" + src + "\" class=\"img-fluid d-inline-block\"></div>";

	act_show_modal( size, title, html );
}

function act_show_modal( size = "xl", title = "", html = "", top = 1 ){
	var size										= ( size == "default" ? "" : size ),
		top											= ( top > 1 ? 0 : top ),
		$modal_dialog								= $( "#" + modal + " .modal-dialog" );

		//REMOVE CLASS
	$modal_dialog.removeClass( modal_xl, modal_lg, modal_sm );
	if( $modal_dialog.hasClass( modal_top ) ) $modal_dialog.removeClass( modal_top );
		//ADD SIZE IF HAS
	( size != "" ? $modal_dialog.addClass( "modal-" + size ) : "" );
		//ADD TOP IF HAS
	if( top == 1 ) $modal_dialog.addClass( modal_top );
		//ADD TITLE, CONTENT
	$( "#" + modal + " .modal-title" ).html( title );
	$( "#" + modal + " .modal-body" ).html( html );

	new bootstrap.Modal( document.getElementById( modal ) ).show();
}

function act_toggle_list( list, btnSelector ){
	var i,
		lists 										= document.querySelectorAll( list );

	for( i = 0; i < lists.length; i++ ){
		( function( list ){
			var j,
				text_open							= text_close = icon_open = icon_close = "",
				expanded							= false,
				limit 								= ( parseInt( list.getAttribute( "data-max" ), 10 ) || 4 ),
				items 								= list.getElementsByClassName( toggle_item ),
				btn_wrap   							= list.nextElementSibling,
				btn 								= ( btn_wrap ? btn_wrap.querySelector( btnSelector ) : null );

				//ẨN LIST KHI NHIỀU HƠN LIMIT
            if( items.length <= limit ){
                if( btn )
                    btn.style.display 				= hide;

                return;
            }

				//ADD CLASS
            for( j = limit; j < items.length; j++ ){
                if( items[j].className.indexOf( is_hide ) === -1 )
					items[j].className 				+= " " + is_hide;
			}

			if( !btn ) return;

				//SỰ KIỆN XEM THÊM HOẶC RÚT GỌN
            btn.onclick 							= function(){
                var k;
				text_open  							= btn.getAttribute( "data-txt-open" ),
				text_close							= btn.getAttribute( "data-txt-close" ),
				icon_open  							= btn.getAttribute( "data-icon-open" ),
				icon_close							= btn.getAttribute( "data-icon-close" );

                if( expanded === false ){
						//MO RA
					expanded 						= true;
					btn.innerHTML 					= ( icon_close + text_close );

                    for( k = limit; k < items.length; k++ )
							//GET CLASS TOGGLE
                        items[k].className 			= items[k].className.replace( new RegExp( "(^|\\s)" + is_hide + "(\\s|$)", "g" ), " " );
				}else{
						//DONG LAI
					expanded 						= false;
					btn.innerHTML 					= ( icon_open + text_open );

                    for( k = limit; k < items.length; k++ )
                        if( items[k].className.indexOf( is_hide ) === -1 ) items[k].className += " " + is_hide;
				}
			}
		} )( lists[i] );
	}
}

function act_collapse( el, class_ ){
	var $btn  										= $( el ),
		$icon 										= $btn.find( "i" ),
		$box  										= $( "." + class_ + "_div" ),
		$collapse									= $( "." + collapse_div );

		/* CLOSE ALL */
	$collapse.not( $box ).addClass( hide );
	$collapse.not( $box ).closest( "th" ).find( "i.fa" ).removeClass( "fa-caret-up" ).addClass( "fa-caret-down" );

		/* OPEN CURRENT */
	$box.toggleClass( hide );
	$icon.toggleClass( "fa-caret-down fa-caret-up" );

	if( !$box.hasClass( hide ) ){
		var $field 									= $box.find( "input, textarea, select" ).first();

		if( $field.is( "select" ) )
			$field.next( ".nice-select" ).focus().trigger( "click" );
		else $field.focus();
	}
}

function act_find( e, el ){
	if( e.key !== "Enter" ) return;

	e.preventDefault();

	if( is_process ) return;
	is_process 										= true;
	var val 										= el.value.trim(),
		url 										= el.dataset.url,
		$load										= $( "." + body_load );

	if( !val || !url ) return;

	$load.css( "display", show );
	$( "body" ).css( "opacity", "0.5" );

	var url 										= new URL( url, window.location.origin );
	url.searchParams.set( el.name, val );

	window.location.href 							= url.toString();
}

function act_format_price( el ){
	if( !el.classList.contains( is_price ) ) return;

	var val											= el.value.replace( /[^0-9<>=]/g, "" ),
		val 										= val.replace( /,/g, "" ),
		match										= val.match( /^(>=|<=|>|<|=)?(\d*)$/ );

	if( !match ) return;

	var operator									= ( match[1] ? match[1] : "" ),
		number										= match[2];

	if( number === "" ){
		el.value 									= operator;

		return;
	}

	el.value 										= ( operator + Number( number ).toLocaleString( "en-US" ) );
}