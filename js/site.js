(function () {
	var downloadZipOption = document.getElementById("downloadZip");
	var viewProperties = document.getElementById("viewProperties");
	var downloadZipOptionContext = document.getElementById("downloadZipContext");
	var viewPropertiesContext = document.getElementById("viewPropertiesContext");
	var selected = [];
	var zipFolderName = '';
	var numList = [];
	var ccNumList = [];
	//var listOfAllRowsOfData = [];
	//var listOfAllPaths =[];
	var defColumnView = [{
			"visible": true,
			"width": "50px"
		},
		{
			"visible": true
		},
		{
			"visible": true
		},
		{
			"visible": true
		},
		{
			"visible": true
		},
		{
			"visible": true
		},
		{
			"visible": true
		},
		{
			"visible": true
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		},
		{
			"visible": false
		}
	];
	//column resizing 

	//col resize end
	function dwnloadZip() {
		var selectedRowList = table.rows('.selected').data().toArray();
		var pathList = [];
		if (listOfAllPaths.length > 1) {
			documentsSelected = listOfAllPaths;
		} else {
			for (var i = 0; i < selectedRowList.length; i++) {
				//if col is added change this
				pathList.push(selectedRowList[i][31]);
			};
			documentsSelected = pathList;
		};


	};
	//save the name of the cookie in drop down
	(function () {
		'use strict'
	var forms = document.querySelectorAll('.needs-validation');
		Array.prototype.slice.call(forms)
		.forEach(function (form) {
		  form.addEventListener('submit', function (event) {
			if (!form.checkValidity()) {
			  event.preventDefault()
			  event.stopPropagation()
			}
	
			form.classList.add('was-validated')
		  }, false)
		});
	})();
	$(document).ready(function () {
		$('#filename').change(function (event) {
			zipFolderName = event.target.value;
		});

		$('#downloadAsZip').click(function (e) {
			e.preventDefault();
			var args = {
				documentsSelected: documentsSelected.join(),
				zipFolderName: zipFolderName
			};
			$.ajax({
				url: downloadFilesURL,
				data: args,
				method: 'GET',
				contentType: 'application/json',
				xhrFields: {
					responseType: 'blob'
				},
				success: function (data) {
					var a = document.createElement('a');
					var blob = new Blob([data], {
						type: "application/zip"
					});
					var url = window.URL.createObjectURL(blob);
					/*var urlm = 'https://pdf-lib.js.org/assets/with_update_sections.pdf';
					modifyPdf(urlm);
					var testDocURL = 'https://astaicsapaued1avp01.blob.core.windows.net/documents/M_SPEC-AST-0003_v1.0.pdf';
					modifyPdf(testDocURL);*/
					a.href = url;
					a.download = zipFolderName + '.zip';
					document.body.append(a);
					a.click();
					a.remove();
					window.URL.revokeObjectURL(url);
					var docFileName = document.getElementById('filename');
					docFileName.value = '';
				}
			});
			var modal = document.getElementById("mySaveModal");
			modal.style.display = "none";
			var defaultOption = document.getElementById('defaultOption');
			defaultOption.selected = true;
		});
		var newCollName = '';
		$('#newCollectionName').change(function(e){
			newCollName = e.target.value;
		});
	
		document.addEventListener('click', function (e) {
			let inside = (e.target.closest('#contextMenu'));
			if (!inside) {
				var contextMenu = document.getElementById('contextMenu');
				if (contextMenu !== null) {
					contextMenu.setAttribute('style', 'display:none');
				};
			}
		});
		const {
			degrees,
			PDFDocument,
			rgb,
			StandardFonts
		} = PDFLib;
		/*async function modifyPdf(url) {
			// Fetch an existing PDF document

			const existingPdfBytes = await fetch(url).then(res => res.arrayBuffer())

			// Load a PDFDocument from the existing PDF bytes
			const pdfDoc = await PDFDocument.load(existingPdfBytes)

			// Embed the Helvetica font
			const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)

			// Get the first page of the document
			const pages = pdfDoc.getPages()
			const firstPage = pages[0]

			// Get the width and height of the first page
			const {
				width,
				height
			} = firstPage.getSize()

			// Draw a string of text diagonally across the first page
			firstPage.drawText('Document Name: STL-1696 Version: 2.0 Effective Date: 27 Apr 2020 This copy of the document was retrieved from the system by QD LMS Admin on 07 Jul 2021', {
				x: 5,
				y: height / 2 + 370,
				size: 10,
				font: helveticaFont,
				color: rgb(0, 0, 0, 0)
			})

			// Serialize the PDFDocument to bytes (a Uint8Array)
			const pdfBytes = await pdfDoc.save()

			// Trigger the browser to download the PDF document
			download(pdfBytes, "pdf-lib_modification_example.pdf", "application/pdf");
		};*/
		const searchBtn = document.getElementById("searchBtn");
		const btnSearch = document.getElementById("btnSearch");
		var loader = document.getElementsByClassName('sf-loader');
		var selectAllOnPage = false;
		function paginateTable() {
			if (document.getElementById("tableDiv").style.display = 'block') {
				table.page.len(10).draw();
				loader[0].style.display = "none";
			};
		};
if(searchBtn != null){
	searchBtn.addEventListener("click", paginateTable, false);
};
if(btnSearch != null){
	btnSearch.addEventListener("click", paginateTable, false);
};
		
		$('#columnBtn').click(function (e) {
			e.preventDefault();
		});

		//drop down menu start
		$('html').click(function () {
			$('.tp-dd-menu').removeClass("tp-active");
		});

		$('.tp-dd-menu ul li').each(function () {
			var delay = $(this).index() * 50 + 'ms';
			$(this).css({
				'-webkit-transition-delay': delay,
				'-moz-transition-delay': delay,
				'-o-transition-delay': delay,
				'transition-delay': delay
			});
		});

		$(".tp-drop").click(function (e) {
			e.stopPropagation();
			$('.tp-dd-menu').toggleClass("tp-active");

			var tpDDMenu = document.getElementsByClassName('.tp-dd-menu')[0];
			//tpDDMenu.style.top = Math.round($("#columnBtn").offset().top) + 18;
		});
		$('.tp-dd-menu').click(function (e) {
			e.stopPropagation();
		});

		//toggle column visibility
		$('input.tp-toggle-vis').on('click', function (e) {
			// Get the column API object
			var column = table.column($(this).attr('data-column'));

			// Toggle the visibility
			column.visible(!column.visible(), false);
			resizeColumns();
			var allColumnVisibility = table.columns().visible().toArray();
			localStorage.setItem('columns selected table view', allColumnVisibility.toString());

		});
		function addToCollection() {
			//select add to collection
			var selectedRowList = table.rows('.selected').data().toArray();
			var documentNumberList = [];
			var docsNumList = []; 
			var num;
			var columnHeaders = table.columns().header();
			for(var i = 0; i < columnHeaders.length; i++){ 
				if(columnHeaders[i].textContent == "Document Number"){
					num = i;
					for(var j = 0; j< selectedRowList.length; j++){ 
						docsNumList.push(selectedRowList[j][num]);
					};
				}
			};
			if (listOfAllPaths.length > 1) {
				documentsSelected = listOfAllPaths;
			} else {
				for (var i = 0; i < selectedRowList.length; i++) {
					//if col is added change this
					documentNumberList.push(selectedRowList[i][num]);
				};
				numList = documentNumberList;
				documentsSelected = documentNumberList;
			};
			var arg = {
				documentNumbers: documentNumberList
			}
		$.ajax({
				url: loadCollectionAddURL,
				data: arg,
				method: 'POST',
				dataType: 'html',
				success: function (data) {
					$('#addToCollectionModal').html('');
					$('#addToCollectionModal').html(data);
					$('#AddCollection_ExistingCollections').removeAttr('multiple');
					var selectobject = document.getElementById("AddCollection_ExistingCollections");
					selectobject.remove(0);
					//pop @ index of 0 1 is now 0
					selectobject.remove(0);
					},
				error: function (xhr, ajaxOptions, thrownError) {
					alert('Failed to retrieve',xhr, ajaxOptions, thrownError);
				}  
			});
			var modal = document.getElementById("addToCollectionModal");
			modal.style.display = "block";
			

		};
		$('input[type="radio"]').on('click change', function (e) {
			var newCollectionOption = document.getElementById("newFormFields");
			var existingColllectionOption = document.getElementById("existingFormFields");
			var createCollectionBtn = document.getElementById("createCollection");
			var addToCollectionBtn = document.getElementById("addToCollection");
			if (e.target.value === "new") {
				newCollectionOption.style.display = "block";
				existingColllectionOption.style.display = "none";
				createCollectionBtn.style.display = "inline-block";
				addToCollectionBtn.style.display = "none";
			} else if (e.target.value === "existing") {
				newCollectionOption.style.display = "none";
				existingColllectionOption.style.display = "block";
				createCollectionBtn.style.display = "none";
				addToCollectionBtn.style.display = "inline-block";
            }
		});
		$("#createCollection").click(function (e) {
			e.preventDefault();
			/*call collection method and send collection name, document number list, collection selected private or public */
			var visibility = document.getElementsByName('visibility');
			var visValue = "";
			if (visibility[0].checked == true) {
				visValue = "Public";
			} else if (visibility[1].checked == true) {
				visValue = "Private";
			}
			var newCollectionName = document.getElementById('newCollectionName').value;
			var selectedRowList = table.rows('.selected').data().toArray();
			var documentNumberList = [];
			var docsNumList = []; 
			var num; 
			var columnHeaders = table.columns().header();
			for(var i = 0; i < columnHeaders.length; i++){ 
				if(columnHeaders[i].textContent == "Document Number"){
					num = i;
					for(var j = 0; j< selectedRowList.length; j++){ 
						docsNumList.push(selectedRowList[j][num]);
					};
				}
			};
			if (listOfAllPaths.length > 1) {
				documentsSelected = listOfAllPaths;
			} else {
				for (var i = 0; i < selectedRowList.length; i++) {
					//if col is added change this
					documentNumberList.push(selectedRowList[i][num]);
				};
				ccNumList = documentNumberList;
				documentsSelected = documentNumberList;
			};

			var collection = {
				DocumentCollection: {
					CollectionName: newCollectionName,
					DocumentNumberList: ccNumList,
					CollectionStatus: visValue
				}
			};
			if (newCollectionName.trim().length > 1) {
				$.ajax({
					url: saveCollectionURL,
					data: collection,
					method: 'POST',
					dataType: 'json',
					success: function (response) {
						if (response.success) {
							var mainModal = document.getElementById('addToCollectionModal');
							mainModal.style.display = "none";
							var collSuccessCreatedModal = document.getElementById('collSuccessCreatedModal');
							collSuccessCreatedModal.style.display = "block";
						} else {							
							alert(response.responseText);
						}

					},
					error: function (xhr, ajaxOptions, thrownError) {
						alert('Failed to retrieve', xhr, ajaxOptions, thrownError);
					}
				});
			} else {
				var mainModal = document.getElementById('addToCollectionModal');
				mainModal.style.display = "block";
				var err = document.getElementById("nameError");
				err.style.display = "block";
            }
		
		});
		$("#addToCollection").click(function (e) {
			e.preventDefault();
			/*send collection name selected, document numbers list*/
			//var selectExistingCollection = document.getElementById('selectExistingCollection');
			var selectExistingCollection = $('#AddCollection_ExistingCollections :selected').text();
			var selectedRowList = table.rows('.selected').data().toArray();
			var documentNumberList = [];
			var docsNumList = []; 
			var num; 
			var columnHeaders = table.columns().header();
			for(var i = 0; i < columnHeaders.length; i++){ 
				if(columnHeaders[i].textContent == "Document Number"){
					num = i;
					for(var j = 0; j< selectedRowList.length; j++){ 
						docsNumList.push(selectedRowList[j][num]);
					};
				}
			};
			if (listOfAllPaths.length > 1) {
				documentsSelected = listOfAllPaths;
			} else {
				for (var i = 0; i < selectedRowList.length; i++) {
					//if col is added change this
					documentNumberList.push(selectedRowList[i][num]);
				};
				numList = documentNumberList;
				documentsSelected = documentNumberList;
			};

			var collection = {
				DocumentCollection: {
					CollectionName: selectExistingCollection,
					DocumentNumberList: numList
				}
			};
		
			$.ajax({
				url: addToCollectionURL,
				data: collection,
				method: 'POST',
				dataType: 'html',
				success: function () {
					console.log('');
				},
				error: function (xhr, ajaxOptions, thrownError) {
					alert('Failed to retrieve', xhr, ajaxOptions, thrownError);
				}  
			});
			var mainModal = document.getElementById('addToCollectionModal');
			mainModal.style.display = "none";
			var addToCollSuccessModal = document.getElementById('addToCollSuccessModal');
			addToCollSuccessModal.style.display = "block";
		});
		//resize columns
		function resizeColumns() {
			table.columns.adjust().draw();
		};
		$(".cancel").click(function (e) {
			e.preventDefault();
			var viewPropsModal = document.getElementById("myModal").style.display;
			var downloadZipModal = document.getElementById("mySaveModal").style.display;
			var addToCollectionModal = document.getElementById("addToCollectionModal").style.display;
			var modalsOpen = [];

			if (viewPropsModal == "block") {
				modalsOpen[0] = "viewPropsModal";
			} else if (downloadZipModal == "block") {
				modalsOpen[0] = "downloadZipModal";
			} else if (addToCollectionModal == "block") {
				modalsOpen[0] = "addToCollectionModal";
			};
			switch (modalsOpen[0]) {
				case 'downloadZipModal':
					//cancel for download zip modal
					var modal = document.getElementById("mySaveModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 'viewPropsModal':
					//cancel for view props modal
					var modal = document.getElementById("myModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 'addToCollectionModal':
					//cancel for add to collection modal
					var modal = document.getElementById("addToCollectionModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 6:
			}
		});

		$(".close").click(function (e) {
			//x for download zip modal
			e.preventDefault();
			var viewPropsModal = document.getElementById("myModal").style.display;
			var downloadZipModal = document.getElementById("mySaveModal").style.display;
			var addToCollectionModal = document.getElementById("addToCollectionModal").style.display;
			var addToCollSuccessModal = document.getElementById("addToCollSuccessModal").style.display;
			var collSuccessCreatedModal = document.getElementById("collSuccessCreatedModal").style.display;
			var modalsOpen = [];

			if (viewPropsModal == "block") {
				modalsOpen[0] = "viewPropsModal";
			} else if (downloadZipModal == "block") {
				modalsOpen[0] = "downloadZipModal";
			} else if (addToCollectionModal == "block") {
				modalsOpen[0] = "addToCollectionModal";
			} else if (addToCollSuccessModal == "block") {
				modalsOpen[0] = "addToCollSuccessModal";
			} else if (collSuccessCreatedModal == "block") {
				modalsOpen[0] = "collSuccessCreatedModal";
			};
			switch (modalsOpen[0]) {
				case 'downloadZipModal':
					//cancel for download zip modal
					var modal = document.getElementById("mySaveModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 'viewPropsModal':
					//cancel for view props modal
					var modal = document.getElementById("myModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 'addToCollectionModal':
					//cancel for add to collection modal
					var modal = document.getElementById("addToCollectionModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 'addToCollSuccessModal':
					//cancel for add to collection success modal
					var modal = document.getElementById("addToCollSuccessModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 'collSuccessCreatedModal':
					//cancel for create collection success modal
					var modal = document.getElementById("collSuccessCreatedModal");
					modal.style.display = "none";
					var defaultOption = document.getElementById('defaultOption');
					defaultOption.selected = true;
					break;
				case 6:
			}
		});

		$('#DT_load tbody').on('click', 'tr', function () {
			//get data for modal
			var modalData = document.getElementsByClassName("details");
			var modalDataF = document.getElementById("link").innerHTML;
			var modalDataFHref = document.getElementById("link").href;
			for (var i = 0; i < modalData.length; i++) {
				modalData[0].href = modalDataFHref;
				modalData[0].innerHTML = modalDataF;
				modalData[0].innerHTML = modalData[0].value;
				modalData[i].value = table.row(this).data()[i + 1];
			}
		});

		jQuery.extend(jQuery.fn.dataTableExt.oSort, {
			"date-dd-mmm-yyyy-asc": function (str1, str2) {
				if (str1 == "")
					return 1;
				if (str2 == "")
					return -1;
				var x = new Date(str1);
				var y = new Date(str2);
				return ((x < y) ? -1 : ((x > y) ? 1 : 0));
			},

			"date-dd-mmm-yyyy-desc": function (str1, str2) {
				if (str1 == "")
					return 1;
				if (str2 == "")
					return -1;
				var x = new Date(str1);
				var y = new Date(str2);
				return ((x < y) ? 1 : ((x > y) ? -1 : 0));
			}
		});
		var actionBtn = document.getElementById('ddselected');
		var downloadZip = document.getElementById('downloadZip');
		var viewProperties = document.getElementById('viewProperties');
		/*dom: 'frtip',*/
		table = $('#DT_load').DataTable({
			"sDom": 'T<"clear">BR<"clear">l<"clear">frtip',
			select: true,
			buttons: [{
					extend: 'excel',
					width: '200px',
					exportOptions: {
						orthogonal: 'export',
						columns: ':visible'
					},     
					customize: function (xlsx) {
						var sheet = xlsx.xl.worksheets['sheet1.xml'];
						var col = $('col', sheet);                  
						$('row c[r^="B"]', sheet).each(function ( index, element) {
							if (index !== 0) {                           
								//change the type to `str` which is a formula
								$(this).attr('t', 'str');
								//append the concat formula
								$(this).append('<f>' + 'HYPERLINK("'+ $('is t', this).text() +'")' + '</f>');
								 // (2.) change the type to `str` which is a formula
								 $(this).attr('t', 'str');
								 // (3.) underline
								 $(this).attr( 's', '4' );
								//remove the inlineStr
								$('is', this).remove();
							}                       
						});
					}
				}, 'colvis',
				{
					text: 'selectAll',
					action: function() {
						table.rows({
							page: 'all'
							}).select();
							 actionBtn.style.display = "block";
							downloadZip.style.display = 'block';
							viewProperties.style.display = 'none'; 
					}
				},
				{
					extend: 'selectNone',
					action: function () {
						table.rows().deselect();
				   		actionBtn.style.display = "none";
					}
				},{
					text: 'Select All On Page',
					action: function() {
						table.rows({
							page: 'current'
							}).select();
							 actionBtn.style.display = "block";
							downloadZip.style.display = 'block';
							viewProperties.style.display = 'none';
					}
				}
			],
			language: {
				search: "",
				searchPlaceholder: "Filter – All Pages",
				buttons: {
					selectAll: "Select all items",
					selectNone: "Select none"
				}
			},
			paging: true,
			pageLength: 20,
			deferRender: true,
			lengthMenu: [10, 25, 50, 100, 500],
			scroller: true,
			colResize: {
				isEnabled: true,
				hoverClass: 'dt-colresizable-hover',
				hasBoundCheck: false,
				minBoundClass: 'dt-colresizable-bound-min',
				maxBoundClass: 'dt-colresizable-bound-max',
				isResizable: function (column) {
					return true;
				},
				onResize: function (column) {},
				onResizeEnd: function (column, columns) {},
				getMinWidthOf: function ($thNode) {}
			},
			columns: defColumnView,
			columnDefs: [{
					orderable: false,
					className: 'select-checkbox',
					targets: 0
				},
				{
					orderable: true,
					"targets": 20,
					type: 'date-dd-mmm-yyyy'
				},
				{
					orderable: true,
					"targets": 21,
					type: 'date-dd-mmm-yyyy'
				},
				{
					orderable: true,
					"targets": 22,
					type: 'date-dd-mmm-yyyy'
				},
				{
					orderable: true,
					"targets": 23,
					type: 'date-dd-mmm-yyyy'
				}
			],
			order: [
				[1, 'asc']
			],
			column: [{
				data: "active",
				render: function (data, type, row) {
					if (type === 'display') {
						return '<input type="checkbox" class="checkbox1 editor-active">';
					}
					return data;
				},
				className: "dt-body-center"
			}],
			"initComplete": function (settings, json) {

				afterTableInitialization(settings, json);
				var loader = document.getElementsByClassName('sf-loader');
				loader[0].style.display = 'none';
				setTimeout(_check_action_visibility, 1);
			},
			className: 'select-checkbox',
			select: {
				style: 'multi',
				selector: 'td:first-child',
				items: 'row'
			},
			colReorder: true,
		colReorder: {
				fixedColumnsLeft: 2
			},
			column: [{
				data: "active",
				render: function (data, type, row) {
				if (type === 'display') {
				return '<input type="checkbox" class="checkbox1 editor-active">';
				}
				return data;
				},
				className: "dt-body-center"
			}],
			stateSave: true,
			retrieve: true
		});
		$("#DT_load").dataTable({
			"sDom": 'T<"clear">BR<"clear">l<"clear">frtip',
			buttons: [{
			extend: 'excel',
			width: '200px',
			exportOptions: {
			orthogonal: 'export',
			columns: ':visible'
			},     
			customize: function (xlsx) {
			var sheet = xlsx.xl.worksheets['sheet1.xml'];
			var col = $('col', sheet);                  
			$('row c[r^="B"]', sheet).each(function ( index, element) {
			if (index !== 0) {                           
			//change the type to `str` which is a formula
			$(this).attr('t', 'str');
			//append the concat formula
			$(this).append('<f>' + 'HYPERLINK("'+ $('is t', this).text() +'")' + '</f>');
			// (2.) change the type to `str` which is a formula
			$(this).attr('t', 'str');
			// (3.) underline
			$(this).attr( 's', '4' );
			//remove the inlineStr
			$('is', this).remove();
			}                       
			});
			}
			},
			{
				text: 'Select All On Page',
				action: function() {
					table.rows({
					page: 'current'
					}).select();
					 actionBtn.style.display = "block";
					downloadZip.style.display = 'block';
					viewProperties.style.display = 'none';
				}
			},
			{
				text: 'selectAll',
				action: function(){
					table.rows({
					page: 'all'
					}).select();
					 actionBtn.style.display = "block";
					downloadZip.style.display = 'block';
					viewProperties.style.display = 'none';  
				}
			},{
				text: 'selectNone',
				action: function(){
					table.rows().deselect();
				   actionBtn.style.display = "none";
				}
			},
			'colvis'
			],
			language: {
			search: "",
			searchPlaceholder: "Filter – All Pages"
			},
			columns: defColumnView,
			columnDefs: [ {
			orderable: false,
			className: 'select-checkbox',
			targets:   0
			} ],
			select: {
			style: 'multi',
			selector: 'td:first-child',
			items: 'row'
			},
			order: [
			[1, 'asc']
			],
			column: [{
			data: "active",
			render: function (data, type, row) {
			if (type === 'display') {
			return '<input type="checkbox" class="checkbox1 editor-active">';
			}
			return data;
			},
			className: "dt-body-center"
			}],
			stateSave: true,
			retrieve: true,
			lengthMenu: [10, 25, 50, 100, 500]
		});
		
		function toggleAllRows(state){
			var data = table.rows();
			if(state == 'none'){
				for(var i = 0; i < data.length; i++){
					data[i][0].checked = false;
				};
			}else if(state == 'all'){
				for(var i = 0; i < data.length; i++){
					data[i][0].checked = true;
				};
			}
		};

		table.on('select', function (e, dt, type, indexes) {
			_check_action_visibility();
		}).on('deselect', function (e, dt, type, indexes) {
			_check_action_visibility();
		});

		function _check_action_visibility() {
			// Enable/Disable the Deselect All
			if (table.rows({
					selected: true
				}).any()) {
				$('.buttons-select-none').removeClass('disabled');
			} else {
				$('.buttons-select-none').addClass('disabled');
			}

			// Enable/Disable the Select All
			if (table.rows({
					selected: true
				}).ids().toArray().length === table.rows().ids().toArray().length) {
				$('a.buttons-select-all').addClass('disabled');
			} else {
				$('a.buttons-select-all').removeClass('disabled');
			}
		}

		function afterTableInitialization(settings, json) {
			table = settings.oInstance.api();
			if (localStorage.getItem('columns selected table view') !== null) {
				var colViewPreferences = localStorage.getItem('columns selected table view').split(',');
				var colViewPreferences = localStorage.getItem('columns selected table view').split(',');
				if (colViewPreferences.length > 1) {
					table.columns().eq(0).each(function (index) {
						var column = table.column(index);
						var visibleBool = colViewPreferences[index];
						var toggleBtn = document.getElementsByClassName('tp-toggle-vis');
						switch (visibleBool) {
							case 'true':
								toggleBtn[index].checked = true;
								return column.visible(true);
							case 'false':
								toggleBtn[index].checked = false;
								return column.visible(false);
						};
					});
				};
			};
			var loader = document.getElementsByClassName('sf-loader');
			loader[0].style.display = "none";
		};

		var toggleBtns = document.getElementsByClassName('tp-toggle-vis');
		var f = [];
		var t = [];
var ckie = '';
	for (var j = 0; j < 29; j++) {
		var strProp = j.toString();
		if (ckie[strProp] == false) {
			f.push(j);
			toggleBtns[j].checked = false;
		} else if (ckie[strProp] == true) {
			t.push(j);
			toggleBtns[j].checked = true;
		}
	};

		
		table.columns(f).visible(false);
		table.columns(t).visible(true);

		$("#DT_load tbody").contextmenu(function (e) {
			var $contextMenu = $("#contextMenu");
			var selectedRows = document.getElementsByClassName("selected");

			if (selectedRows.length > 1) {
				downloadZipOptionContext.style.display = 'block';
				viewPropertiesContext.style.display = 'none';
				$contextMenu.css({
					display: "block",
					left: e.pageX,
					top: e.pageY
				});
				return false;
			} else if (selectedRows.length === 1) {
				viewPropertiesContext.style.display = 'block';
				downloadZipOptionContext.style.display = 'none';
				$contextMenu.css({
					display: "block",
					left: e.pageX,
					top: e.pageY
				});
			}
			$contextMenu.on("click", "a", function () {
				$contextMenu.hide();
			});
		});
		//event delegation
		$(document).on("click",".page-link",function(){
			if(selectAllOnPage !== true){
				var selectNoneBtn = $('button.dt-button.buttons-select-none.disabled')[0];
				if(selectNoneBtn.disabled !== true){
					let trth = document.querySelector('#thCheckBox'); 
					trth.innerHTML = "";
					var input = document.createElement('input');
					input.type = "checkbox";
					input.id = "selectAll";
					input.checked = true;
					trth.appendChild(input);
					input.addClass('th-checkbox');
					input.addClass('checkbox1');
				}else{
					let trth = document.querySelector('#thCheckBox'); 
					trth.innerHTML = "";
					var input = document.createElement('input');
					input.type = "checkbox";
					input.id = "selectAll";
					input.checked = false;
					trth.appendChild(input);
					table.rows({page: 'all'}).deselect();
					table.column(0).nodes().to$().each(function (index) {
						$(this).find('.select-checkbox').prop('checked', false);
						$(this).find('.checkbox1').prop('checked', false);
					});
				};
			}else{
				let trth = document.querySelector('#thCheckBox'); 
				trth.innerHTML = "";
				var input = document.createElement('input');
				input.type = "checkbox";
				input.id = "selectAll";
				input.checked = false;
				trth.appendChild(input);
			}
			$("table td").hover(function (e) {
				if(e.target.outerText !== ""){
					var hoverToolTip = document.getElementById("hoverToolTip");
					hoverToolTip.style.display = "block";
					hoverToolTip.style.left = e.pageX + 'px';
					hoverToolTip.style.top = e.pageY + 'px';
					var toolTipContent = document.getElementById("toolTipContent");
					toolTipContent.innerHTML = e.target.outerText;
				}
			});
	
		});
		
		$("table td").hover(function (e) {
			if(e.target.outerText !== ""){
				var hoverToolTip = document.getElementById("hoverToolTip");
				hoverToolTip.style.display = "block";
				hoverToolTip.style.left = e.pageX + 'px';
				hoverToolTip.style.top = e.pageY + 'px';
				var toolTipContent = document.getElementById("toolTipContent");
				toolTipContent.innerHTML = e.target.outerText;
			}
		});

		// mouse out hide tool tip
		var tble = document.getElementById('DT_load');
		if(tble !== null){
			tble.addEventListener("mouseout", function () {
				var hoverToolTip = document.getElementById("hoverToolTip");
				hoverToolTip.style.display = "none";
			}, false);
		};
		$("#viewPropertiesContext").on('click', function (e) {
			var modal = document.getElementById("myModal");
			modal.style.display = "block";
			var $contextMenu = $("#contextMenu");
			$contextMenu.hide();
		});

		$("#downloadZipContext").on('click', function (e) {
			var modal = document.getElementById("mySaveModal");
			modal.style.display = "block";
			dwnloadZip();
			var $contextMenu = $("#contextMenu");
			$contextMenu.hide();
		});
		$("#addToCollectionsContext").on('click', function (e) {
			var modal = document.getElementById("addToCollectionModal");
			modal.style.display = "block";
	
			var $contextMenu = $("#contextMenu");
			$contextMenu.hide();
		});
		$('#DT_load tbody').on('click', 'tr', function () {
			var id = this.id;
			var index = $.inArray(id, selected);
			var start = table.page.info().start;
			var end = table.page.info().end;
			var displayedItems = end - start;
			var selectedRows = document.getElementsByClassName("selected");
			var actionBtn = document.getElementById('ddselected');
			if (index === -1) {
				selected.push(id);
			} else {
				selected.splice(index, 1);
			}
			$(this).toggleClass('selected');
			$('#ddselected').toggleClass('tp-dropdown');
			var a = document.getElementById('ddselected');
			//display buttons for the dropdown depending on how many selected
			if(selectedRows.length == 0){
				actionBtn.style.display = 'none';
			}
			else if (selectedRows.length > 1) {
				$('#ddselected').removeClass('tp-dropdown');
				actionBtn.style.display = 'block';
				downloadZipOption.style.display = 'block';
				viewProperties.style.display = 'none';

			} else if (selectedRows.length === 1) {
				$('#ddselected').removeClass('tp-dropdown');
				actionBtn.style.display = 'block';
				viewProperties.style.display = 'block';
				downloadZipOption.style.display = 'none';
			}
			//check and uncheck select all checkbox depending on # of rows selected
			/*if (selectedRows.length !== displayedItems) {
				document.getElementById('selectAll').checked = false;
			} else if (selectedRows.length === displayedItems) {
				document.getElementById('selectAll').checked = true;
			}*/
		});

//select all and deselect all
$('input#selectAll:checkbox').change(function () {
	//if select all box is checked
	if ($(this).is(':checked')) {
		$('input#selectAll').prop('checked',true);
		//all checkboxes in the table change to selected
		table.rows('.odd').nodes().to$().addClass('selected');
		table.rows('.even').nodes().to$().addClass('selected');
		$(this).find('.select-checkbox').prop('checked', true);
		$('#ddselected').removeClass('tp-dropdown');
		//display the options for actions drop down
		downloadZipOption.style.display = 'block';
		viewProperties.style.display = 'none';
		if (table.page.info().pages > 1) {

			//Update number of records selected 
			/*var numberOfSelectedRecords = document.getElementById('numberOfRecords');
			numberOfSelectedRecords.innerHTML = table.page.info().length;*/

			//Update number of total records
			/*var numberOfTotalRecords = document.getElementById('numberOfTotalRecords');
			numberOfTotalRecords.innerHTML = table.page.info().recordsTotal;*/

			//Display banner to select all checkboxes on all pages
			/*var selectAllSearchResultsBanner = document.getElementById('selectAllBanner');
			selectAllSearchResultsBanner.style.display = "block";*/
		}

	} else {
		$('input#selectAll').prop('checked',false);
		table.rows('.odd').nodes().to$().removeClass('selected');
		table.rows('.even').nodes().to$().removeClass('selected');
		$(this).find('.select-checkbox').prop('checked', false);
		$('#ddselected').addClass('tp-dropdown');
		//Display banner to select all checkboxes on all pages
		/*var selectAllSearchResultsBanner = document.getElementById('selectAllBanner');
		selectAllSearchResultsBanner.style.display = "none";*/
	}
});

$(".rtp-dropdown").change(function () {
	var downloadZip = document.getElementById('downloadZip').selected;
	var viewProperties = document.getElementById('viewProperties').selected;
	var addToCollectionsO;
	if(document.getElementById('addToCollections')){
		addToCollectionsO = document.getElementById('addToCollections').selected;
	};
	var selectedDropdown = ['none'];

	if (downloadZip === true) {
		selectedDropdown[0] = 'downloadZip';
	}
	if (viewProperties === true) {
		selectedDropdown[0] = 'viewProperties';
	}
	if (addToCollectionsO === true) {
		selectedDropdown[0] = 'addToCollection';
	}
	if (viewProperties !== true && downloadZip !== true && addToCollectionsO !== true) {
		selectedDropdown[0] = 'none';
	}

	switch (selectedDropdown[0]) {
		case 'downloadZip':
			var modal = document.getElementById("mySaveModal");
			modal.style.display = "block";
			dwnloadZip();
			break;
		case 'viewProperties':
			var modal = document.getElementById("myModal");
			modal.style.display = "block";
			break;
		case 'addToCollection':
			var modal = document.getElementById("addToCollectionModal");
			modal.style.display = "block";
			addToCollection();
			break;
		case 'none':

			break;
	}
});
		$(".tp-dropdown").change(function () {
			var downloadZip = document.getElementById('downloadZip').selected;
			var viewProperties = document.getElementById('viewProperties').selected;
			var addToCollectionsO;
			if(document.getElementById('addToCollections')){
				addToCollectionsO = document.getElementById('addToCollections').selected;
			};
			var selectedDropdown = ['none'];

			if (downloadZip === true) {
				selectedDropdown[0] = 'downloadZip';
			}
			if (viewProperties === true) {
				selectedDropdown[0] = 'viewProperties';
			}
			if (addToCollectionsO === true) {
				selectedDropdown[0] = 'addToCollection';
			}
			if (viewProperties !== true && downloadZip !== true && addToCollectionsO !== true) {
				selectedDropdown[0] = 'none';
			}

			switch (selectedDropdown[0]) {
				case 'downloadZip':
					var modal = document.getElementById("mySaveModal");
					modal.style.display = "block";
					dwnloadZip();
					break;
				case 'viewProperties':
					var modal = document.getElementById("myModal");
					modal.style.display = "block";
					break;
				case 'addToCollection':
					var modal = document.getElementById("addToCollectionModal");
					modal.style.display = "block";
					addToCollection();
					break;
				case 'none':

					break;
				case 4:

					break;
				case 5:

					break;
				case 6:

			}
		});

		//clear select all when navigating to new page
		$(document).on('click', '.paginate_button', function () {
			table.rows('.odd').nodes().to$().removeClass('selected');
			table.rows('.even').nodes().to$().removeClass('selected');
			$('#ddselected').addClass('tp-dropdown');
			document.getElementById('selectAll').checked = false;
		});
		

$("#DT_load").colResizable({
    fixed:false,
    liveDrag:true,
    gripInnerHtml:"<div class='grip2'></div>", 
    draggingClass:"dragging",
	resizeMode:'overflow'
});

	});
})();