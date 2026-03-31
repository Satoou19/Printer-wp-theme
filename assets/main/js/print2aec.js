var add												= "ajax-add-print",
	index											= "ajax-print",
	remove											= "ajax-remove-print",
	div_print										= "div-print",
	show_print										= "number",
	table_print										= "tk-tbl-print";

function print_( class_ = div_print, show = 0 ){
	var $load										= $( "." + load ),
		$class										= $( "." + class_ + " ." + show_print ),
		url											= baseurl + index,
		$table										= $( "." + table_print );
		show_table 									= ( $table.length > 0 ? 1 : show );

	$load.css( "display", show ).next().css( "opacity", "0.8" );

	$.get( url, { show: show_table } ).done( function( kq ){
		kq											= jQuery.parseJSON( kq );

		$class.html( kq.total );
		$table.html( kq.html );
	} ).fail( function( err ){
		console.error( err );
	} ).always( function(){
		$load.css( "display", hide ).next().css( "opacity", 1 );

		is_process 									= false;
	} );
}

function add_print( e, class_ ){
	e.preventDefault();

	if( is_process ) return false;
	is_process 										= true;

	var $class										= $( "." + class_ );

	if( typeof $class !== "undefined" && $class.length > 0 ){
		var url										= baseurl + add + "?k=" + class_;

		$.get( url ).done( function( kq ){
			print_( div_print );
			fly_print( class_, div_print );
		} ).fail( function( err ){
			console.error( err );
		} ).always( function(){
			is_process 								= false;
		} );
	}
}

function act_submit_print( e, class_ ){
	e.preventDefault();

	if( is_process )  return false;

	is_process 										= true;
	var $class										= $( "." + class_ );

	if( $class.length > 0 ){
		var	id										= $( "." + class_ + " .id" ).val();
			//qty									= $( "." + class_ + " .qty" ).val();

		act_form( baseurl + "add-print", { id } );
	}
}

function fly_print( class_, div ){
	var $this										= $( "." + class_ ),
		$div										= $( "." + div );

	if( typeof $div !== "undefined" && $div.length > 0 ){
		//$( "html, body" ).animate( {
			//"scrollTop" : $div.position().top
		//} );

		if( typeof $this !== "undefined" && $this.length > 0 ) act_fly( $this, $div );
	}
}

function remove_print( e, id ){
	e.preventDefault();
	if( !id ) return false;
	if( is_process ) return false;

	is_process 										= true;

	$.post( baseurl + remove, { id } ).done( function( kq ){
		print_();
	} ).fail( function( err ){
		console.error( err );
	} ).always( function(){
		is_process 									= false;
	} );
}