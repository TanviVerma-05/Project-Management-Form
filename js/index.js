
var connToken = "90933332|-31949154332373979|90902589";

var jpdbBaseURL = "https://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";

var projectDBName = "COLLEGE-DB";
var projectRelationName = "PROJECT-TABLE";

var recNo;


// This function executes when the page loads

$(document).ready(function () {
    resetForm();
});


// Function to save record number

function saveRecNo2LS(jsonObj) {
    var lvData = JSON.parse(jsonObj.data);
    localStorage.setItem('recno', lvData.rec_no);
}


// Function to get Project ID as JSON object

function getProjectIdAsJsonObj() {

    var projectid = $('#projectid').val();

    var jsonStr = {
        id: projectid
    };

    return JSON.stringify(jsonStr);
}


// Function to fill existing project data in the form

function fillData(jsonObj) {

    saveRecNo2LS(jsonObj);

    var record = JSON.parse(jsonObj.data).record;

    $('#projectname').val(record.name);
    $('#assignedto').val(record.assignedto);
    $('#assignmentdate').val(record.assignmentdate);
    $('#deadline').val(record.deadline);

}


// Function to validate and get form data

function validateData() {

    var projectIdVar = $("#projectid").val();

    if (projectIdVar === "") {
        alert("Project ID is Required");
        $("#projectid").focus();
        return "";
    }


    var projectNameVar = $("#projectname").val();

    if (projectNameVar === "") {
        alert("Project Name is Required");
        $("#projectname").focus();
        return "";
    }


    var assignedToVar = $("#assignedto").val();

    if (assignedToVar === "") {
        alert("Assigned To is Required");
        $("#assignedto").focus();
        return "";
    }


    var assignmentDateVar = $("#assignmentdate").val();

    if (assignmentDateVar === "") {
        alert("Assignment Date is Required");
        $("#assignmentdate").focus();
        return "";
    }


    var deadlineVar = $("#deadline").val();

    if (deadlineVar === "") {
        alert("Deadline is Required");
        $("#deadline").focus();
        return "";
    }


    var jsonStrObj = {

        id: projectIdVar,
        name: projectNameVar,
        assignedto: assignedToVar,
        assignmentdate: assignmentDateVar,
        deadline: deadlineVar

    };

    return JSON.stringify(jsonStrObj);

}


// Function to get project data based on Project ID

function getProject() {

    var projectIdJsonObj = getProjectIdAsJsonObj();

    var getReqStr = createGET_BY_KEYRequest(
        connToken,
        projectDBName,
        projectRelationName,
        projectIdJsonObj
    );

    jQuery.ajaxSetup({async: false});

    var resJsonObj = executeCommandAtGivenBaseUrl(
        getReqStr,
        jpdbBaseURL,
        jpdbIRL
    );

    jQuery.ajaxSetup({async: true});


    // If Project ID does not exist

    if (resJsonObj.status === 400) {

        $("#projectname").prop("disabled", false);
        $("#assignedto").prop("disabled", false);
        $("#assignmentdate").prop("disabled", false);
        $("#deadline").prop("disabled", false);

        $("#save").prop("disabled", false);
        $("#update").prop("disabled", true);
        $("#reset").prop("disabled", false);

        $("#projectname").focus();

    }


    // If Project ID already exists

    else if (resJsonObj.status === 200) {

        $("#projectid").prop("disabled", true);

        fillData(resJsonObj);

        $("#projectname").prop("disabled", false);
        $("#assignedto").prop("disabled", false);
        $("#assignmentdate").prop("disabled", false);
        $("#deadline").prop("disabled", false);

        $("#save").prop("disabled", true);
        $("#update").prop("disabled", false);
        $("#reset").prop("disabled", false);

        $("#projectname").focus();

    }

    else {

        alert("Error retrieving project data: " +
              JSON.stringify(resJsonObj));

    }

}


// Function to reset the form

function resetForm() {

    $("#projectid").val("");
    $("#projectname").val("");
    $("#assignedto").val("");
    $("#assignmentdate").val("");
    $("#deadline").val("");


    // Enable only the primary key field

    $("#projectid").prop("disabled", false);

    // Disable all other input fields

    $("#projectname").prop("disabled", true);
    $("#assignedto").prop("disabled", true);
    $("#assignmentdate").prop("disabled", true);
    $("#deadline").prop("disabled", true);


    // Disable all control buttons

    $("#save").prop("disabled", true);
    $("#update").prop("disabled", true);
    $("#reset").prop("disabled", true);


    localStorage.removeItem("recno");

    recNo = "";

    $("#projectid").focus();

}


// Function to save new project data

function saveData() {

    var jsonStrObj = validateData();

    if (jsonStrObj === "") {
        return;
    }

    var putReqStr = createPUTRequest(
        connToken,
        jsonStrObj,
        projectDBName,
        projectRelationName
    );

    jQuery.ajaxSetup({async: false});

    var resJsonObj = executeCommandAtGivenBaseUrl(
        putReqStr,
        jpdbBaseURL,
        jpdbIML
    );

    jQuery.ajaxSetup({async: true});


    if (resJsonObj.status === 200) {

        alert("Project Data Saved Successfully!");

        resetForm();

        $('#projectid').focus();

    }

    else {

        alert("Error Saving Project Data: " +
              JSON.stringify(resJsonObj));

    }

}


// Function to update existing project data

function updateData() {

    var jsonStrObj = validateData();

    if (jsonStrObj === "") {
        return;
    }

    $('#update').prop("disabled", true);

    var updateReqStr = createUPDATERecordRequest(
        connToken,
        jsonStrObj,
        projectDBName,
        projectRelationName,
        localStorage.getItem("recno")
    );

    jQuery.ajaxSetup({async: false});

    var resultObj = executeCommandAtGivenBaseUrl(
        updateReqStr,
        jpdbBaseURL,
        jpdbIML
    );

    jQuery.ajaxSetup({async: true});


    if (resultObj.status === 200) {

        alert("Project Data Updated Successfully!");

        resetForm();

        $('#projectid').focus();

    }

    else {

        alert("Error Updating Project Data: " +
              JSON.stringify(resultObj));

        $('#update').prop("disabled", false);

    }

}
