var enter_flag										= false,
	div_cart										= "div-cart",
	tbl												= "tbl",
	total											= "tk-total",
	top_											= "tk-top",
	table											= "tk-tbl-cart",
	pre_url											= "tk-prefix",
	minus											= "minus",
	plus											= "plus",
	quantity_update									= "quantity-edit",
	input_cart										= "input-cart",
	ship											= "ship_info",
	vat												= "vat_info",
	url 											= ( $( "." + pre_url ).data( "url" ) || ( baseurl + "index-cart" ) ),
	url_add											= ( baseurl + "ajax-add" ),
	url_add_code									= ( baseurl + "add-code" ),
	url_update										= ( baseurl + "update-cart" ),
	url_remove										= ( baseurl + "remove-cart" );

$( document ).ready( function(){
	$( document ).on( "click", ".button." + plus + ", .button." + minus, function( e ){
        e.preventDefault();

		if( is_process ) return false;

		is_process 									= true;
		var qty										= 1,
			$tbl									= $( "#" + tbl ),
			show 									= ( $tbl.length && parseInt( $tbl.val(), 10 ) === 1 ? 1 : 0 ),
			input 									= $( this ).closest( "." + quantity_update ).find( "." + input_number ),
			id										= input.attr( "id" ),
			btn										= ( $( this ).hasClass( plus ) ? plus : minus ),
			val										= ( parseInt( input.val(), 10 ) || 0 );

		if( show == 1 ) update( id, qty, btn );
		else if( $( this ).closest( "#" + modal ).length ){
			if( btn === plus ) input.val( val + 1 );
			else if( btn === minus && val > 1 ) input.val( val - 1 );
		}

		is_process									= false;
	} );

		/*
	$( document ).on( "click", ".button." + plus + ", .button." + minus, function( e ){
        e.preventDefault();

		if( is_process ) return false;

		is_process 									= true;
		var qty										= 1,
			input 									= $( this ).closest( "." + quantity_update ).find( "." + input_number ),
			id										= input.attr( "id" ),
			btn										= ( $( this ).hasClass( plus ) ? plus : minus );

		update( id, qty, btn );
	} );

		/*
    $( document ).on( "click", ( ".button." + plus ), function( e ){
        e.preventDefault();

		if( is_process ) return false;

		is_process 									= true;
		var qty										= 1,
			input 									= $( this ).closest( "." + quantity_update ).find( "." + input_number ),
			id										= input.attr( "id" ),
			btn										= plus;

		update( id, qty, btn );
    } );

    $( document ).on( "click", ( ".button." + minus ), function( e ){
        e.preventDefault();

		if( is_process ) return false;

		is_process 									= true;
		var qty										= 1,
			input 									= $( this ).closest( "." + quantity_update ).find( "." + input_number ),
			id										= input.attr( "id" ),
			btn										= minus;

		update( id, qty, btn );
    } );
		*/

	$( document ).on( "keydown", ( "." + input_cart ), function( e ){
		if( e.which === 13 ){
			e.preventDefault();

			enter_flag								= true;
			input_update( $( this ) );
		}
	} );

	$( document ).on( "blur", ( "." + input_cart ), function(){
		if( enter_flag ){
			enter_flag 								= false;
			return;
		}

		input_update( $( this ) );
	} );

	$( "#" + ship + ", #" + vat ).click( function(){
		if( is_process ) return false;

		is_process 									= true;
		var	id										= this.id,
			div										= $( ".div-" + id ),
			div_pre									= div.prev( "div" );

		if( $( this ).is( ":checked" ) ){
			div.removeClass( hide );
			div.find( "input" ).prop( "required", true );
			div_pre.addClass( active );
		}else{
			div.addClass( hide );
			div.find( "input" ).prop( "required", false );
			div_pre.removeClass( active );
		}

		is_process 									= false;
	} );
} );

function cart(){
	var	$load										= $( "." + load ),
		$tbl										= $( "#" + tbl ),
		show_table 									= ( $tbl.length && parseInt( $tbl.val(), 10 ) === 1 ? 1 : 0 ),
		prefix										= ( $( "." + pre_url ).length > 0 ? $( "." + pre_url ).attr( "value" ) : "" );

	$load.css( "display", show ).next().css( "opacity", "0.5" );

	$.post( url, { show: show_table, prefix } ).done( function( kq ){
		kq											= jQuery.parseJSON( kq );
		var $total									= $( "." + total ),
			$top									= $( "." + top_ ),
			$table									= $( "." + table );

		$total.html( kq.total );

		( kq.html_top == "" ? $top.css( "display", "none" ) : $top.css( "display", "block" ).html( kq.html_top ) );
		$table.html( kq.html )
	} ).fail( function( err ){
		console.error( err );
	} ).always( function(){
		$load.css( "display", hide ).next().css( "opacity", 1 );

		is_process 									= false;
	} );
}

function add_cart( e, class_ ){
	e.preventDefault();

	if( is_process ) return false;
	is_process 										= true;

	var $class										= $( "." + class_ );

	if( typeof $class !== "undefined" && $class.length > 0 ){
		var id										= class_.match(/(\d+)$/)?.[1],
			url										= url_add;

		$.post( url, { id } ).done( function( kq ){
			cart();
			fly( class_, div_cart );
		} ).fail( function( err ){
			console.error( err );
		} ).always( function(){
			is_process 								= false;
		} );
	}
}

function add_code( e ){
	e.preventDefault();
	if( is_process ) return false;

	is_process 										= true;
	var $load										= $( "." + load );

	$load.css( "display", show ).next().css( "opacity", "0.5" );

	$.post( url_add_code ).done( function( kq ){
		cart();
	} ).fail( function( err ){
		console.error( err );
	} ).always( function(){
		is_process 									= false;
	} );
}

function act_submit( e, class_ ){
	e.preventDefault();

	if( is_process )  return false;

	is_process 										= true;
	var $class										= $( "." + class_ );

	if( $class.length > 0 ){
		var	id										= $( "." + class_ + " .id" ).val(),
			qty										= $( "." + class_ + " .qty" ).val();

		act_form( baseurl + "add-cart", { id, qty } );
	}
}

function input_update( input ){
    var btn											= "",
		id  										= input.attr( "id" ),
        qty 										= ( parseInt( input.val() ) || 0 );

    if( !id || isNaN( qty ) || qty < 1 ) return;

    update( id, qty, btn );
}

function update( id, qty, btn = "" ){
	var $load										= $( "." + load ),
		btn											= ( btn == minus ? minus : ( btn == plus ? btn : "" ) );

	if( !id || isNaN( qty ) ) return false;

	$load.css( "display", show ).next().css( "opacity", "0.5" );

	$.post( url_update, { id, qty, btn } ).done( function( kq ){
		cart();
	} ).fail( function( err ){
		console.error( err );
	} ).always( function(){
		is_process 									= false;
	} );
}

function remove_cart( e, id ){
	e.preventDefault();
	if( !id ) return false;
	if( is_process ) return false;

	is_process 										= true;

	$.post( url_remove, { id } ).done( function( kq ){
		cart();
	} ).fail( function( err ){
		console.error( err );
	} ).always( function(){
		is_process 									= false;
	} );
}

function fly( class_, div ){
	var $this										= $( "." + class_ ),
		$div										= $( "." + div );

	if( typeof $div !== "undefined" && $div.length > 0 ){
		//$( "html, body" ).animate( {
			//"scrollTop" : $div.position().top
		//} );

		if( typeof $this !== "undefined" && $this.length > 0 ) act_fly( $this, $div );
	}
}

function act_fly( flyer, fly_to ){
	var divider 									= 3,
		flyer_clone 								= $( flyer ).clone();
		x 											= ( $( fly_to ).offset().left + ( $( fly_to ).width() / 2 ) - ( $( flyer ).width() / divider ) / 2 ),
		y 											= ( $( fly_to ).offset().top + ( $( fly_to ).height() / 2 ) - ( $( flyer ).height() / divider ) / 2 );

	$( flyer_clone ).css( { position: "absolute", top: $( flyer ).offset().top + "px", left: $( flyer ).offset().left + "px", opacity: 1, "z-index": 1000 } );
	$( "body" ).append( $( flyer_clone ) );

	$( flyer_clone ).animate( {
		opacity: 0.5,
		left: x,
		top: y,
		width: $( flyer ).width() / divider,
		height: $( flyer ).height() / divider
	}, 700,
	function(){
		$( fly_to ).fadeOut( "fast", function(){ $( fly_to ).fadeIn( "fast", function(){ $( flyer_clone ).fadeOut( "fast", function(){ $( flyer_clone ).remove() } ) } ) } );
	} );
}