var loader = document.getElementsByClassName('sf-loader');
// when user clicks search get data
$('form[name="Form"]').submit(function (e) {
    e.preventDefault();
    var a = document.getElementsByClassName('sf-loader');
    a[0].style.display = 'block';
    //loader[0].style.display = "block";
    var form = $(this);
    getData(form)
        .then(data => $("#tableDiv").html(data))
        .catch(err => alert("Error Retrieving Data:", err));
       // loader[0].style.display = "none";
});

//async/await function for performance
const getData = async (form) => {
    const response = await $.ajax({
        type: "POST",
        url: loadGridURL,
        data: form.serialize()
    });
  return response;
};

//resize columns
function resizeColumns() {
    table.columns.adjust().draw();
};

$(document).ready(function () {
    $(".js-example-placeholder-single").select2({
        placeholder: "SLC Documents System Name",
        allowClear: true
    });
    $(".js-slcdocumentsprojectname-placeholder-single").select2({
        placeholder: "SLC Documents Project Name",
        allowClear: true
    });
    $(".js-owningcode-placeholder-single").select2({
        placeholder: "Owning Code",
        allowClear: true
    });
    $(".js-documenttype-placeholder-single").select2({
        placeholder: "Document Type",
        allowClear: true
    });
    $(".js-documentsubtype-placeholder-single").select2({
        placeholder: "Document Sub Type",
        allowClear: true
    });
    $(".js-owninglocation-placeholder-single").select2({
        placeholder: "Owning Location",
        allowClear: true
    });
    $(".js-group-placeholder-single").select2({
        placeholder: "Group",
        allowClear: true
    });
    $(".js-subgroup-placeholder-single").select2({
        placeholder: "Sub Group",
        allowClear: true
    });
    $(".js-owningdivision-placeholder-single").select2({
        placeholder: "Owning Division",
        allowClear: true
    });
    $(".js-subdivision-placeholder-single").select2({
        placeholder: "Sub Division",
        allowClear: true
    });
    $(".js-product-placeholder-single").select2({
        placeholder: "Product",
        allowClear: true
    });
    $(".js-documentowner-placeholder-single").select2({
        placeholder: "Document Owner",
        allowClear: true
    });
    $(".js-language-placeholder-single").select2({
        placeholder: "Language    ",
        allowClear: true,
        width: "resolve"
    });
    var addedSearch;
    var searchInputField;
    var selectedChip;
    var docNameHelperText = document.getElementById('docNameHelperText');
    var listOfChips = [];
    var loader = document.getElementsByClassName('sf-loader');
    var select = document.querySelector('#savedSearches');
    var selectIds = []; 
    var selectElements = document.getElementsByTagName('select');

    var selectedGeoScopeChip;
    var geoScopeHelperText = document.getElementById('geoScopeHelperText');
    var listOfGeoScopeChips = [];
    const sortDropdowns = (selectO) =>{
        var options = $(selectO);
        var arr = options.map(function(_, o) {
            return {
                t: $(o).text(),
                v: o.value
            };
        }).get();
        arr.sort(function(o1, o2) {
         return o1.t.toLowerCase() > o2.t.toLowerCase() ? 1 : o1.t.toLowerCase() < o2.t.toLowerCase() ? -1 : 0;
        });
        options.each(function(i, o) {
            o.value = arr[i].v;
            $(o).text(arr[i].t);
        });
    };

    for(var i = 0; i < selectElements.length; i ++){
        if(selectElements[i].id !== "InputDocument_InputStatus"){
            var selectOption = "select#" + selectElements[i].id + ' option';
            selectIds.push(selectOption);
            sortDropdowns(selectOption);
        } 
    };
    var selectGeoScopeValues = document.getElementById("InputDocument_InputGeoScopes");
    var geoScopeDataList = document.getElementById("geoscopes");
    var listOfOptionValues = [];
    if(selectGeoScopeValues != null){
  //grab all option values from select geo scope
  for (var i = 2; i < selectGeoScopeValues.children.length; i ++){ 
    listOfOptionValues.push(selectGeoScopeValues.children[i].value);
};

for (var j = 0; j < listOfOptionValues.length; j++){
    geoScopeDataList.innerHTML += "<option>"+listOfOptionValues[j]+"</option>"; 
};
    }
  
    //populate document name chip
    $('#selectedChipToAdd').change(function (e) {
      selectedChip = e.target.value;
      docNameHelperText.innerHTML = "";
    });

    //populate geoScope chip
    $('#selectedGeoScopeChipToAdd').change(function (e) {
        selectedGeoScopeChip = e.target.value;
        geoScopeHelperText.innerHTML = "";
    });

    //add geoScope chip
    $('#addGeoScopeChipBtn').click(function (e) {
        e.preventDefault();
        var geoChipAlreadyAdded = listOfGeoScopeChips.includes(selectedGeoScopeChip);
        if (selectedGeoScopeChip.trim() == "") {
            geoScopeHelperText.innerHTML = "Please enter in a document name";
        } else if (selectedGeoScopeChip.trim() !== "" && geoChipAlreadyAdded === true) {
            geoScopeHelperText.innerHTML = "Document already added";
        } else if (selectedGeoScopeChip.trim() !== "" && geoChipAlreadyAdded === false && listOfGeoScopeChips.length < 10) {
            listOfGeoScopeChips.push(selectedGeoScopeChip.trim());
            var geoScopeChip = document.createElement('div');
            geoScopeChip.className = "sf-chip";
            var deleteGeoScopeChip = document.createElement('button');
            deleteGeoScopeChip.type = "button";
            deleteGeoScopeChip.innerHTML = "&#x2716;";
            deleteGeoScopeChip.id = listOfGeoScopeChips[listOfGeoScopeChips.length - 1];
            deleteGeoScopeChip.className = "sf-delete-chip";
            geoScopeChip.innerHTML = selectedGeoScopeChip.trim();
            geoScopeChip.appendChild(deleteGeoScopeChip);
            var geoScopeChipsDisplayed = document.getElementById("geoScopeChipsDisplayed");
            geoScopeChipsDisplayed.appendChild(geoScopeChip); 
        }
        document.getElementById('InputDocument_InputGeoScopes').value = listOfGeoScopeChips;
        document.getElementById('selectedGeoScopeChipToAdd').value = '';
     
  
    });

    //add document name chip
    $('#addChipBtn').click(function (e) {
        e.preventDefault();
        var chipAlreadyAdded = listOfChips.includes(selectedChip);
        if (selectedChip.trim() == "") {
            docNameHelperText.innerHTML = "Please enter in a document name";
        } else if (selectedChip.trim() !== "" && chipAlreadyAdded === true) {
            docNameHelperText.innerHTML = "Document already added";
        } else if (selectedChip.trim() !== "" && chipAlreadyAdded === false && listOfChips.length < 10) {
            listOfChips.push(selectedChip.trim());
            var chip = document.createElement('div');
            chip.className = "sf-chip";
            var deleteChip = document.createElement('button');
            deleteChip.type = "button";
            deleteChip.innerHTML = "&#x2716;";
            deleteChip.id = listOfChips[listOfChips.length - 1];
            deleteChip.className = "sf-delete-chip";
            chip.innerHTML = selectedChip.trim();
            chip.appendChild(deleteChip);
            var chipsDisplayed = document.getElementById("chipsDisplayed");
            chipsDisplayed.appendChild(chip);
            document.getElementById('InputDocument_InputDocumentName').value = listOfChips;
        }
        document.getElementById('selectedChipToAdd').value = '';
    });

    //if document name chip is deleted
    function handler(event) {
		var target = $(event.target);
		if (target.is("button")) {
			var deletedItem = target.parent()[0].firstChild.data;
			var index = listOfChips.findIndex(chip => chip == deletedItem);
			var removed = listOfChips.splice(index, 1);
			target.parent().remove();
			document.getElementById('InputDocument_InputDocumentName').value = listOfChips;
		}
	};

    //if geoScope chip is deleted
    function handler(event) {
		var target = $(event.target);
		if (target.is("button")) {
			var deletedGeoScopeItem = target.parent()[0].firstChild.data;
			var index = listOfGeoScopeChips.findIndex(chip => chip == deletedGeoScopeItem);
			var removed = listOfGeoScopeChips.splice(index, 1);
			target.parent().remove();
			document.getElementById('InputDocument_InputGeoScopes').value = listOfGeoScopeChips;
		}
	};
    //clicking x on a document name chip deletes document namechip
    $("#chipsDisplayed").click(handler);

    //clicking x on a geoScope chip deletes geoScope chip
    $("#geoScopeChipsDisplayed").click(handler);

    //placeholder effect when typing
    $(".sf-input").keydown(function (e) {
        var sfInputText = e.target.value.trim();
        var x = e.target.parentElement.lastElementChild;
        x.style.top = "-10px";
        x.style.fontSize = ".825rem";
        x.style.color = "firebrick";
        x.style.backgroundColor = "white";
    });

    //placeholder effect when empty 
    $(".sf-input").focusout(function (e) {
        var sfInputText = e.target.value.trim();
        if (sfInputText !== "") {
            var x = e.target.parentElement.lastElementChild;
            x.style.top = "-10px";
            x.style.fontSize = ".825rem";
            x.style.color = "firebrick";
            x.style.backgroundColor = "white";
        } else {
            var x = e.target.parentElement.lastElementChild;
            x.style.top = "10px";
            x.style.fontSize = "1rem";
            x.style.position = "absolute";
            x.style.paddingLeft = "3px";
            x.style.paddingRight = "3px";
            x.style.backgroundColor = "transparent";
            x.style.color = "rgba(0,0,0,.60)";
        }
    });

    //placeholder effect when focusing in
    $(".sf-input").focusin(function (e) {
        var sfInputText = e.target.value.trim();
        var x = e.target.parentElement.lastElementChild;
        x.style.backgroundColor = "white";
        x.style.top = "-10px";
        x.style.fontSize = ".825rem";
        x.style.color = "firebrick";
    });

    //set value of full text search typed
    $('#appendedInputButton').change(function (event) {
        searchInputField = event.target.value;
    });

    //set value of add to cookie name typed
    $('#newSavedSearch').change(function (event) {
        addedSearch = event.target.value;
    });

	//get todays date
    Date.prototype.toDateInputValue = (function () {
        var local = new Date(this);
        local.setMinutes(this.getMinutes() - this.getTimezoneOffset());
        return local.toJSON().slice(0, 10);
    });

    //set date to todays date when calendar is clicked on 
    $('#InputDocument_InputApprovedStart').focusin(function (e) {
        $('#InputDocument_InputApprovedStart').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputApprovedEnd').focusin(function (e) {
        $('#InputDocument_InputApprovedEnd').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputEffectiveStart').focusin(function (e) {
        $('#InputDocument_InputEffectiveStart').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputEffectiveEnd').focusin(function (e) {
        $('#InputDocument_InputEffectiveEnd').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputIssuedStart').focusin(function (e) {
        $('#InputDocument_InputIssuedStart').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputIssuedEnd').focusin(function (e) {
        $('#InputDocument_InputIssuedEnd').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputReviewStart').focusin(function (e) {
        $('#InputDocument_InputReviewStart').val(new Date().toDateInputValue());
    });

    $('#InputDocument_InputReviewEnd').focusin(function (e) {
        $('#InputDocument_InputReviewEnd').val(new Date().toDateInputValue());
    });

    //save the name of the cookie in drop down
    const cookieValue = document.cookie.split('; ');
	
	function alertCookieValue() {
		for (var j = 0; j < cookieValue.length; j++) {
			var optionName = cookieValue[j].split("=");
			var option = document.createElement('option');
			var select = document.getElementById('savedSearches');
			if (optionName[0] == 'ai_session' || optionName[0] == 'ai_user' || optionName[0] == '' || optionName[0] == 'ApplicationGatewayAffinityCORS' || optionName[0] == 'ApplicationGatewayAffinity') {
				console.log(' ');
			} else {
				option.innerHTML = optionName[0];
                option.value = optionName[0];
				select.append(option);
			}
		}
	};
	alertCookieValue();

	//setting the cookie name and value
	function setCookie(name, value) {
		var date = new Date();
		date.setTime(date.getTime() + (1000*60*60*24*1000));
		document.cookie = name + "=" + escape(value) + "; path=/; expires=" + date.toGMTString() + "; secure;";
	};

  	//store all the form values in the cookie
	function storeValues(form) {
        var vis = table.columns().visible();
        var vals = vis.slice(0,29);    
		setCookie(form.id, JSON.stringify({
			"cname": form['cname'].value,
			"InputDocument.InputDocumentName": form['InputDocument.InputDocumentName'].value,
			"InputDocument.InputStatus": form['InputDocument.InputStatus'].value,
			"InputDocument.InputDocumentNumber": form['InputDocument.InputDocumentNumber'].value,
			"InputDocument.InputDocumentTitle": form['InputDocument.InputDocumentTitle'].value,
			"InputDocument.InputProjectName": form['InputDocument.InputProjectName'].value,
			"InputDocument.InputSystemName": form['InputDocument.InputSystemName'].value,
			"InputDocument.InputDocType": form['InputDocument.InputDocType'].value,
			"InputDocument.InputDocSubType": form['InputDocument.InputDocSubType'].value,
			"InputDocument.InputOwningLocation": form['InputDocument.InputOwningLocation'].value,
			"InputDocument.InputGroup": form['InputDocument.InputGroup'].value,
			"InputDocument.InputSubGroup": form['InputDocument.InputSubGroup'].value,
			"InputDocument.InputOwningDivision": form['InputDocument.InputOwningDivision'].value,
			"InputDocument.InputOwningSubDivision": form['InputDocument.InputOwningSubDivision'].value,
			"InputDocument.InputOwningCode": form['InputDocument.InputOwningCode'].value,
			"InputDocument.InputProduct": form['InputDocument.InputProduct'].value,
			"InputDocument.InputOwner": form['InputDocument.InputOwner'].value,
            "InputDocument.InputGeoScopes": form['InputDocument.InputGeoScopes'].value,
			"InputDocument.InputAlternativeReference": form['InputDocument.InputAlternativeReference'].value,
			"InputDocument.InputCauseNumber": form['InputDocument.InputCauseNumber'].value,
			"InputDocument.InputPOService": form['InputDocument.InputPOService'].value,
			"InputDocument.InputPreviousDocument": form['InputDocument.InputPreviousDocument'].value,
			"InputDocument.InputLanguage": form['InputDocument.InputLanguage'].value,
			"InputDocument.InputApprovedStart": form['InputDocument.InputApprovedStart'].value,
			"InputDocument.InputApprovedEnd": form['InputDocument.InputApprovedEnd'].value,
			"InputDocument.InputEffectiveStart": form['InputDocument.InputEffectiveStart'].value,
			"InputDocument.InputEffectiveEnd": form['InputDocument.InputEffectiveEnd'].value,
			"InputDocument.InputIssuedStart": form['InputDocument.InputIssuedStart'].value,
			"InputDocument.InputIssuedEnd": form['InputDocument.InputIssuedEnd'].value,
			"InputDocument.InputReviewStart": form['InputDocument.InputReviewStart'].value,
			"InputDocument.InputReviewEnd": form['InputDocument.InputReviewEnd'].value,
            "0":vals[0],
            "1":vals[1],
            "2":vals[2],
            "3":vals[3],
            "4":vals[4],
            "5":vals[5],
            "6":vals[6],
            "7":vals[7],
            "8":vals[8],
            "9":vals[9],
            "10":vals[10],
            "11":vals[11],
            "12":vals[12],
            "13":vals[13],
            "14":vals[14],
            "15":vals[15],
            "16":vals[16],
            "17":vals[17],
            "18":vals[18],
            "19":vals[19],
            "20":vals[20],
            "21":vals[21],
            "22":vals[22],
            "23":vals[23],
            "24":vals[24],
            "25":vals[25],
            "26":vals[26],
            "27":vals[27],
            "28":vals[28],
            "29":vals[29],
            "30":vals[30],
            "31":vals[31]
		}));
		return true;
	};

 	//getting cookie by name
     function getCookie(name) {
		var re = new RegExp(name + "=([^;]+)");
		var value = re.exec(document.cookie);
		return (value != null) ? unescape(value[1]) : null;
	};

 	//Clicking green -> to save cookie 
    $('#addSearch').click(function (e) {
        e.preventDefault();
        // display arrow btns and input text and hide + button and dropdown
        var searchBtn = document.getElementById('newSearchBtn');
        var savedSearches = document.getElementById('savedSearches');
        var newSavedSearch = document.getElementById('newSavedSearch');
        var addSearch = document.getElementById('addSearch');
        var columnsSelected = table.columns().visible().toArray();
        searchBtn.innerHTML = " + ";
        savedSearches.style.display = "block";
        newSavedSearch.style.display = "none";
        addSearch.style.display = "none";

        var o = new Option(addedSearch, addedSearch);

        /// jquerify the DOM object 'o' so we can use the html method
        $(o).html(addedSearch);
        $("#savedSearches").append(o);
        var new_class = "selectedSearch";
        var nodes = document.querySelectorAll("#savedSearches > option");
        var last = nodes[nodes.length - 1];
        last.className = new_class;
        last.name = addedSearch;
        last.id = addedSearch;
        last.value = addedSearch;
        // localStorage.setItem(addedSearch, addedSearch);
        var setFormID = document.getElementsByName('Form');
        setFormID[0].id = addedSearch;
        storeValues(document.getElementById(addedSearch));
        $('#' + addedSearch)[0].reset();
    });

    function createChips(listOfChips){
        for(var i = 0; i < listOfChips.length; i++){
            var chip = document.createElement('div');
            chip.className = "sf-chip";
            var deleteChip = document.createElement('button');
            deleteChip.type = "button";
            deleteChip.innerHTML = "&#x2716;";
            deleteChip.id = listOfChips[listOfChips.length - 1];
            deleteChip.className = "sf-delete-chip";
            chip.innerHTML = listOfChips[i].trim().replace("%20", " ");
            chip.appendChild(deleteChip);
            var chipsDisplayed = document.getElementById("chipsDisplayed");
            chipsDisplayed.appendChild(chip);
        }
        document.getElementById('InputDocument_InputDocumentName').value = listOfChips;
    };
    function createGeoScopeChips(listOfChips){
        for(var i = 0; i < listOfChips.length; i++){
            var chip = document.createElement('div');
            chip.className = "sf-chip";
            var deleteChip = document.createElement('button');
            deleteChip.type = "button";
            deleteChip.innerHTML = "&#x2716;";
            deleteChip.id = listOfChips[listOfChips.length - 1];
            deleteChip.className = "sf-delete-chip";
            chip.innerHTML = listOfChips[i].trim().replace("%20", " ");
            chip.appendChild(deleteChip);
            var chipsDisplayed = document.getElementById("geoScopeChipsDisplayed");
            chipsDisplayed.appendChild(chip);
        }
        document.getElementById('InputDocument_InputGeoScopes').value = listOfChips;
    }; 
    function loadDisabledValue(ddSelect,val){
        if(val != '') {
            var o = new Option(val, val);
            $(o).html(val);
            var idSelectorddSelect = "#"+ddSelect;
            $(idSelectorddSelect).append(o);
            Array.from(document.querySelector(idSelectorddSelect).options).forEach(function(option_element) { 
                    if(option_element.value == val){
                        document.getElementById(ddSelect).disabled = false;
                        document.getElementById(ddSelect).value = val;
                        option_element.selected = true;
                        //document.getElementById(ddSelect).placeholder = '';
                        document.getElementById(ddSelect).style.background = 'white';
                    }
                });
      
            }else{
                document.getElementById(ddSelect).disabled = true;
        }; 
                  

    };
   
    //selecting a saved cookie from dropdown populates the form and loads table
    $(".savedSearches").change(function (e) {
        e.preventDefault();
        listOfChips = [];
        listOfGeoScopeChips=[];
        resetChips();
        var chosenSearch = document.getElementsByClassName('savedSearches')[0];
        if(chosenSearch.selectedIndex == 0){
            loader[0].style.display = "none";
            document.getElementById("tableDiv").style.display = 'none';
            document.getElementsByName('Form')[0].reset();
        }else{
            loader[0].style.display = "block";
            ckie = JSON.parse(getCookie(e.target.value));
            var inputDocumentNameField = document.getElementById('InputDocument_InputDocumentName');
            var inputDocumentNumberField = document.getElementById('InputDocument_InputDocumentNumber');
            var inputDocumentTitleField = document.getElementById('InputDocument_InputDocumentTitle');
            var sdlcDocumentsInputProjectNameField = document.getElementById('InputDocument_InputProjectName');
            var sdlcDocumentsInputSystemNameField = document.getElementById('InputDocument_InputSystemName');
            var inputDocTypeField = document.getElementById('InputDocument_InputDocType');
            var inputDocSubTypeField = document.getElementById('InputDocument_InputDocSubType');
            var inputOwningLocationField = document.getElementById('InputDocument_InputOwningLocation');
            var inputGroupField = document.getElementById('InputDocument_InputGroup');
            var inputSubGroupField = document.getElementById('InputDocument_InputSubGroup');
            var inputOwningDivisionField = document.getElementById('InputDocument_InputOwningDivision');
            var inputOwningSubDivisionField = document.getElementById('InputDocument_InputOwningSubDivision');
            var inputOwningCodeField = document.getElementById('InputDocument_InputOwningCode');
            var inputProductField = document.getElementById('InputDocument_InputProduct');
            var inputOwnerField = document.getElementById('InputDocument_InputOwner');
            var inputGeoScopesField = document.getElementById('InputDocument_InputGeoScopes');
            var inputAlternativeReferenceField = document.getElementById('InputDocument_InputAlternativeReference');
            var inputCauseNumberField = document.getElementById('InputDocument_InputCauseNumber');
            var inputPOServiceField = document.getElementById('InputDocument_InputPOService');
            var inputPreviousDocumentField = document.getElementById('InputDocument_InputPreviousDocument');
            var inputLanguageField = document.getElementById('InputDocument_InputLanguage');
            var inputApprovedStartField = document.getElementById('InputDocument_InputApprovedStart');
            var inputApprovedEndField = document.getElementById('InputDocument_InputApprovedEnd');
            var inputEffectiveStartField = document.getElementById('InputDocument_InputEffectiveStart');
            var inputEffectiveEndField = document.getElementById('InputDocument_InputEffectiveEnd');
            var inputIssuedStartField = document.getElementById('InputDocument_InputIssuedStart');
            var inputIssuedEndField = document.getElementById('InputDocument_InputIssuedEnd');
            var inputReviewStartField = document.getElementById('InputDocument_InputReviewStart');
            var inputReviewEndField = document.getElementById('InputDocument_InputReviewEnd');
            var inputStatusField = document.getElementById('InputDocument_InputStatus');
        
            inputDocumentNameField.value = ckie['InputDocument.InputDocumentName'];
            inputDocumentNumberField.value = ckie['InputDocument.InputDocumentNumber'];
            inputDocumentTitleField.value = ckie['InputDocument.InputDocumentTitle'];

            sdlcDocumentsInputSystemNameField.value = ckie['InputDocument.InputSystemName'];
            $('#InputDocument_InputSystemName').trigger('change');
              sdlcDocumentsInputProjectNameField.value = ckie['InputDocument.InputProjectName'];

            var sdlcDocumentsInputProjectNameFieldStr = 'InputDocument_InputProjectName';
            loadDisabledValue(sdlcDocumentsInputProjectNameFieldStr,ckie['InputDocument.InputProjectName']);
            inputDocTypeField.value = ckie['InputDocument.InputDocType'];
            $('#InputDocument_InputDocType').trigger('change');

            inputDocSubTypeField.value = ckie['InputDocument.InputDocSubType'];
            
            var inputDocSubTypeFieldStr = 'InputDocument_InputDocSubType';
            loadDisabledValue(inputDocSubTypeFieldStr,ckie['InputDocument.InputDocSubType']);
            inputOwningLocationField.value = ckie['InputDocument.InputOwningLocation'];
            $('#InputDocument_InputOwningLocation').trigger('change');
             inputGroupField.value = ckie['InputDocument.InputGroup'];
            var inputGroupFieldStr = 'InputDocument_InputGroup';
            loadDisabledValue(inputGroupFieldStr,ckie['InputDocument.InputGroup']);

            inputSubGroupField.value = ckie['InputDocument.InputSubGroup'];
            var inputSubGroupFieldStr = 'InputDocument_InputSubGroup';
            loadDisabledValue(inputSubGroupFieldStr,ckie['InputDocument.InputSubGroup']);
     


            inputOwningDivisionField.value = ckie['InputDocument.InputOwningDivision'];
            $('#InputDocument_InputOwningDivision').trigger('change');
            inputOwningSubDivisionField.value = ckie['InputDocument.InputOwningSubDivision'];
            var inputOwningSubDivisionFieldStr = 'InputDocument_InputOwningSubDivision';
            loadDisabledValue(inputOwningSubDivisionFieldStr,ckie['InputDocument.InputOwningSubDivision']);


           
            inputOwningCodeField.value = ckie['InputDocument.InputOwningCode'];
            $('#InputDocument_InputOwningCode').trigger('change');
            inputProductField.value = ckie['InputDocument.InputProduct'];
            $('#InputDocument_InputProduct').trigger('change');
            inputOwningLocationField.value = ckie['InputDocument.InputOwningLocation'];
            inputOwnerField.value = ckie['InputDocument.InputOwner'];
            inputGeoScopesField.value = ckie['InputDocument.InputGeoScopes'];
            $('#InputDocument_InputOwner').trigger('change');
            inputAlternativeReferenceField.value = ckie['InputDocument.InputAlternativeReference'];
            inputCauseNumberField.value = ckie['InputDocument.InputCauseNumber'];
            inputPOServiceField.value = ckie['InputDocument.InputPOService'];
            inputPreviousDocumentField.value = ckie['InputDocument.InputPreviousDocument'];
            inputLanguageField.value = ckie['InputDocument.InputLanguage'];
            $('#InputDocument_InputLanguage').trigger('change');
            inputApprovedStartField.value = ckie['InputDocument.InputApprovedStart'];
            inputApprovedEndField.value = ckie['InputDocument.InputApprovedEnd'];
            inputEffectiveStartField.value = ckie['InputDocument.InputEffectiveStart'];
            inputEffectiveEndField.value = ckie['InputDocument.InputEffectiveEnd'];
            inputIssuedStartField.value = ckie['InputDocument.InputIssuedStart'];
            inputIssuedEndField.value = ckie['InputDocument.InputIssuedEnd'];
            inputReviewStartField.value = ckie['InputDocument.InputReviewStart'];
            inputReviewEndField.value = ckie['InputDocument.InputReviewEnd'];
            inputStatusField.value = ckie['InputDocument.InputStatus'];
           
    
            var form = $('form[name="Form"]');
            var str = form.serialize();
            var splitstr = str.split('&');
            for (var i = 0; i < splitstr.length - 1; i++) {
                var splitItem = splitstr[i].split('');
                if (splitItem[splitItem.length - 1] !== "=") {
                    var rejoinedItem = splitItem.join('');
                    var propName = rejoinedItem.split('=');
                    if(propName[0] == "InputDocument.InputDocumentName"){
                        if(propName[1].includes('%2C')){
                            listOfChips.push(...propName[1].split('%2C'));
                            createChips(listOfChips);
                        }else{
                            listOfChips.push(propName[1]);
                            createChips(listOfChips);
                        }
                    }
                    if(propName[0] == "InputDocument.InputGeoScopes"){                  
                        if(propName[1].includes('%2C')){
                            listOfGeoScopeChips.push(...propName[1].split('%2C'));                           
                            createGeoScopeChips(listOfGeoScopeChips);
                        }else{                            
                            listOfGeoScopeChips.push(propName[1]);
                            createGeoScopeChips(listOfGeoScopeChips);
                        }
                    } else{
                        var label = document.getElementsByName(propName[0])[0].nextElementSibling;
                      /*  label.style.display = "block";
                        label.style.background = "white";
                        label.style.top = "-10px";
                        label.style.fontSize = "0.825rem";
                        label.style.color = "firebrick";
                        label.style.position = "absolute";
                        label.style.paddingLeft = "3px";
                        label.style.paddingRight = "3px";*/
                    }
                };
            };
            form[0]['InputDocument_InputGeoScopes'].value = form[0]['InputDocument_InputGeoScopes'].value.replace("%20", " ");
            //fix this for saved search where geoscope has a space in the name.
            $.ajax({
                type: "POST",
                url: loadGridURL,
                data: form.serialize(),
                success: function (data) {
                    $("#tableDiv").html(data);
                    document.getElementById("tableDiv").style.display = 'block';
                    loader[0].style.display = "none";
                    setTimeout(() => {
                        if(sdlcDocumentsInputProjectNameField.value == ''){
                            sdlcDocumentsInputProjectNameField.value = ckie['InputDocument.InputProjectName'];
                            $('#InputDocument_InputProjectName').trigger('change');    
                        };
                        if(inputDocSubTypeField.value == ''){
                            inputDocSubTypeField.value = ckie['InputDocument.InputDocSubType'];
                            $('#InputDocument_InputDocSubType').trigger('change');
                        };
                        if( inputOwningSubDivisionField.value == ''){
                            inputOwningSubDivisionField.value = ckie['InputDocument.InputOwningSubDivision'];
                            $('#InputDocument_InputOwningSubDivision').trigger('change');
                        };
                        if( inputGroupField.value == ''){
                            inputGroupField.value = ckie['InputDocument.InputGroup'];
                           $('#InputDocument_InputGroup').trigger('change');
                        };
                 
                    }, 2000);
                    setTimeout(() => {
                    if( inputSubGroupField.value == ''){
                        inputSubGroupField.value = ckie['InputDocument.InputSubGroup'];
                       $('#InputDocument_InputSubGroup').trigger('change');
                    };
                }, 4000);
                },
                error: function(XMLHttpRequest, textStatus, errorThrown) { 
                    loader[0].style.display = "none";
                    setTimeout(() => {
                        if(sdlcDocumentsInputProjectNameField.value == ''){
                            sdlcDocumentsInputProjectNameField.value = ckie['InputDocument.InputProjectName'];
                            $('#InputDocument_InputProjectName').trigger('change');    
                        };
                        if(inputDocSubTypeField.value == ''){
                            inputDocSubTypeField.value = ckie['InputDocument.InputDocSubType'];
                            $('#InputDocument_InputDocSubType').trigger('change');
                        };
                        if( inputOwningSubDivisionField.value == ''){
                            inputOwningSubDivisionField.value = ckie['InputDocument.InputOwningSubDivision'];
                            $('#InputDocument_InputOwningSubDivision').trigger('change');
                        };
                        if( inputGroupField.value == ''){
                            inputGroupField.value = ckie['InputDocument.InputGroup'];
                           $('#InputDocument_InputGroup').trigger('change');
                        };
              
                    }, 2000);
                    setTimeout(() => {
                        if( inputSubGroupField.value == ''){
                            inputSubGroupField.value = ckie['InputDocument.InputSubGroup'];
                           $('#InputDocument_InputSubGroup').trigger('change');
                        };
                    }, 4000);
                }    
            });
       
        };
    });

    //clicking + to add a new saved search displays input
    $('#newSearchBtn').click(function (e) {
        e.preventDefault();
        var searchBtn = document.getElementById('newSearchBtn');
        var savedSearches = document.getElementById('savedSearches');
        var newSavedSearch = document.getElementById('newSavedSearch');
        var addSearch = document.getElementById('addSearch');
        if (searchBtn.innerHTML == " + ") {
            searchBtn.innerHTML = "&#8678;";
            savedSearches.style.display = "none";
            newSavedSearch.style.display = "block";
            addSearch.style.display = "block";
        } else {
            searchBtn.innerHTML = " + ";
            savedSearches.style.display = "block";
            newSavedSearch.style.display = "none";
            addSearch.style.display = "none";
        }
    });

    //full text search button click
	$('#searchBtn').click(function (e) {
        if (validateForm() === false) {
            e.preventDefault();
            document.getElementById("tableDiv").style.display = 'none';
        } else {
            document.getElementById('appendedInputButton').value = searchInputField;
            document.getElementById("tableDiv").style.display = 'block';
            return true;
        }
    });

     //dropdown changes get and load values in disabled dropdowns
    $('#InputDocument_InputSystemName').change(function () {
        var ddlSDLCDocumentsInputSystemName = "#InputDocument_InputSystemName";
        $.getJSON(loadProjectsURL, { system: $(ddlSDLCDocumentsInputSystemName).val() }, function (data) {
            var items = '';
            $('#InputDocument_InputProjectName').empty();
            $('#InputDocument_InputProjectName').html("<option class='opt' value='' selected></option>");
            $.each(data, function (i, projectNames) {
                items += "<option class='opt' value='" + projectNames.text + "'>" + projectNames.text + "</option>"
            });
            $('#InputDocument_InputProjectName').has('.opt').prop("disabled", false);
            $('#InputDocument_InputProjectName').html(items);
            var inputProjectNameSelect = 'select#InputDocument_InputProjectName option';
            sortDropdowns(inputProjectNameSelect);
        });
    });

    $('#InputDocument_InputOwningDivision').change(function () {
        var ddlInputOwningDivision = "#InputDocument_InputOwningDivision";
        $.getJSON(getOwningSubDivisionsURL, { owningDivision: $(ddlInputOwningDivision).val() }, function (data) {
            var items = '';
            $('#InputDocument_InputOwningSubDivision').empty();
            $('#InputDocument_InputOwningSubDivision').html("<option class='opt' value='' selected></option>");
            $.each(data, function (i, subDivisions) {
                items += "<option class='opt' value='" + subDivisions + "'>" + subDivisions + "</option>"
            });
            $('#InputDocument_InputOwningSubDivision').has('.opt').prop("disabled", false);
            $('#InputDocument_InputOwningSubDivision').html(items);
            var subDivisionSelect = 'select#InputDocument_InputOwningSubDivision option';
            sortDropdowns(subDivisionSelect);
        });
    });

    $('#InputDocument_InputDocType').change(function () {
        var ddlInputDocType = "#InputDocument_InputDocType";
        $.getJSON(getDocumentSubTypesURL, { documentType: $(ddlInputDocType).val() }, function (data) {
            var items = '';
            $('#InputDocument_InputDocSubType').empty();
            $('#InputDocument_InputDocSubType').html("<option class='opt' value='' selected></option>");
            $.each(data, function (i, documentSubTypes) {
                items += "<option class='opt' value='" + documentSubTypes + "'>" + documentSubTypes + "</option>"
            });
            $('#InputDocument_InputDocSubType').has('.opt').prop("disabled", false);
            $('#InputDocument_InputDocSubType').html(items);
            var subTypeSelect = 'select#InputDocument_InputDocSubType option';
            sortDropdowns(subTypeSelect);
        });
    });

    $('#InputDocument_InputOwningLocation').change(function () {
        var ddlInputOwningLocation = "#InputDocument_InputOwningLocation";
        $.getJSON(getDocumentGroupsURL, { owningLocation: $(ddlInputOwningLocation).val() }, function (data) {
            var items = '';
            $('#InputDocument_InputGroup').empty();
            $('#InputDocument_InputSubGroup').empty();
            $('#InputDocument_InputGroup').html("<option class='opt' value='' selected></option>");
            $.each(data, function (i, inputGroups) {
                items += "<option class='opt' value='" + inputGroups + "'>" + inputGroups + "</option>"
            });
            $('#InputDocument_InputGroup').has('.opt').prop("disabled", false);
            $('#InputDocument_InputGroup').html(items);
            var inputGroupSelect = 'select#InputDocument_InputGroup option';
            sortDropdowns(inputGroupSelect);
        });
    });

    $('#InputDocument_InputGroup').change(function () {
        var ddlInputOwningLocation = "#InputDocument_InputOwningLocation";
        var ddlInputGroup = "#InputDocument_InputGroup";
        $.getJSON(getDocumentSubGroupsURL, { owningLocation: $(ddlInputOwningLocation).val(), group: $(ddlInputGroup).val() }, function (data) {
            var items = '';
            $('#InputDocument_InputSubGroup').empty();
            $('#InputDocument_InputSubGroup').html("<option class='opt' value='' selected></option>");
            $.each(data, function (i, inputSubGroups) {
                items += "<option class='opt' value='" + inputSubGroups + "'>" + inputSubGroups + "</option>"
            });
            $('#InputDocument_InputSubGroup').has('.opt').prop("disabled", false);
            $('#InputDocument_InputSubGroup').html(items);
            var inputSubGroupSelect = 'select#InputDocument_InputSubGroup option';
            sortDropdowns(inputSubGroupSelect);
        });
    });


    //expand form more/less fields
    $('#displayFields').click(function (e) {
        e.preventDefault();
        var btnText = document.getElementById("displayFields");
        $(".sf-more").toggleClass("sf-hidden-fields");
        if (btnText.innerText === "More Fields") {
            btnText.innerText = "Less Fields";
        } else {
            btnText.innerText = "More Fields";
        };
    });

 	//display error if only all is selected 
     function displayErr() {
		var frm = document.getElementsByName('Form');
		var counter = 0;

		for (var j = 7; j < frm[0].length; j++) {
			if (counter == 29 && frm[0][13].value == "All" && frm[0][4].value == "" && document.getElementById('geoScopeChipsDisplayed').children.length == 0) {
				toastr.optionsOverride = 'positionclass:toast-bottom-full-width';
				toastr.error('Please enter a search parameter');
				return false;
			} else if (frm[0][j].value == "") {
				counter += 1;
			} else if (frm[0][j].value !== "" && frm[0][13].value !== "All") {
				return true;
			} else {
				console.log(' ');
			};
		};
	};

	//display error if only all is selected
	function validateForm() {
		var inputSearch = [];
		var counter = 0;
		for (var ii = 0; ii < 30; ii++) {
			inputSearch.push(document.forms["Form"][ii].value);
			if (counter == 29 && document.getElementById('InputDocument_InputStatus').value == "All" && document.getElementById('geoScopeChipsDisplayed').children.length == 0) {
				toastr.error('Please enter a search parameter');
				return false;
			} else if (document.forms["Form"][ii].value == "") {
				counter += 1;
			} else if (document.forms["Form"][ii].value !== "") {
				return true;
			}
		}
	};

   //clicking the search button loads table
    $('#btnSearch').click(function (e) {
        // show when the button is clicked
        var a = document.getElementsByClassName('sf-loader');
        a[0].style.display = 'block';
        //loader[0].style.display = "block";
        if (displayErr() === false) {
            e.preventDefault();
            document.getElementById("tableDiv").style.display = 'none';
            loader[0].style.display = "none";
        } else{
            document.getElementById("tableDiv").style.display = 'block';
            loader[0].style.display = "none";
            return true;
        }
    });

    //clear chips when reset btn is clicked
    function resetChips() {
        var sfChips = document.getElementsByClassName('sf-chip');
        var len = sfChips.length;
        for (var l = 0; l < len; l++) {
            sfChips[0].remove();
        };
    };

    function resetSelectedRows(){
        var tableBody = $("table tbody");
        tableBody.find('tr').each(function (i) {
            $(this).removeClass('selected');    
        });
     
    };

      function clearForm(form) {
        // iterate over all of the inputs for the given form element
        $(':input',form).each(function() {
          var type = this.type;
          var tag = this.tagName.toLowerCase(); // normalize case
          // it's ok to reset the value attr of text inputs, 
          // password inputs, and textareas
          if (type == 'text' || type == 'password' || tag == 'textarea')
            this.value = "";
          // checkboxes and radios need to have their checked state cleared 
          // but should *not* have their 'value' changed
          else if (type == 'checkbox' || type == 'radio')
            this.checked = false;
          // select elements need to have their 'selectedIndex' property set to -1
          // (this works for both single and multiple select elements)
          else if (tag == 'select')
            this.selectedIndex = -1;
        });
      };
    //Reset button
    $('#B2').click(function (e) {
        e.preventDefault();
      $('#InputDocument_InputSystemName').trigger('change');
      $('#InputDocument_InputDocType').trigger('change');
      $('#InputDocument_InputOwningLocation').trigger('change');
      $('#InputDocument_InputOwningDivision').trigger('change');
      $('#InputDocument_InputOwningCode').trigger('change');
      $('#InputDocument_InputProduct').trigger('change');
      $('#InputDocument_InputOwner').trigger('change');
      $('#InputDocument_InputLanguage').trigger('change');


      $('#InputDocument_InputProjectName').trigger('change');
      $('#InputDocument_InputDocSubType').trigger('change');
      $('#InputDocument_InputSubGroup').trigger('change');
      $('#InputDocument_InputSubDivision').trigger('change');
     
        document.getElementById("tableDiv").style.display = 'none';
        var loader = document.getElementsByClassName('sf-loader');
        loader[0].style.display = 'none';
        listOfChips = [];
        listOfGeoScopeChips = [];
        resetChips();
        resetSelectedRows();
        var frm = document.getElementsByName('Form')[0];
        frm.reset();
        clearForm(document.getElementsByName('Form')[0]);
    });
    $('th').on('click', function () {
        reportWindowSize();
    });
const widthOutput = document.querySelectorAll('.resizer');

var cbWidth = 0;

function reportWindowSize() {
	var checkbox = document.querySelector('th.select-checkbox');
	var checkboxTD = document.querySelector('td.select-checkbox');
	var cbWidthCurr = checkbox.style.width;
	if (cbWidth != cbWidthCurr) {
		resizeColumns();
		cbWidth = nwidth;

	};
};


});