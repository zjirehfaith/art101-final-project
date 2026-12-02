let collegeScores= [0,1,2,3,4,5,6,7,8,9];

// trm[late]

// #second-stage { display: none; }


$("#start").click( function(){

$("#question01-options").show();
$("#start-menu").hide();
$("#title").hide();
$("#question1").text('How Do you Spend The Weekend?');

});



$("#party, #chill, #movies, #doomscroll, #tv-home, #shop, #beach, #boardwalk, #bake, #downtown").click( function(e){
    const college=$(this).attr("college");
   collegeScores[college]=collegeScores[college]+1;
   console.log(college);
$("#question02-options").show();
$("#question01-options").hide();
$("#question1").hide();
$("#question2").text('Whats Your Favorite Campus Hangout Spot?');

});




$("#squiggle, #koipond, #eastfield, #oakes, #nets, #dorm, #porter-meadow, #floor-lounge, #library, #quarry-plaza").click( function(){
const college=$(this).attr("college");
   collegeScores[college]=collegeScores[college]+1;
   console.log(college);
$("#question03-options").show();
$("#question02-options").hide();
$("#question2").hide();
$("#question3").text('Whats Your Favorite / Go-To Dining Hall / Food Spot?');

});


$("#rcc-oakes, #oakes-cafe, #porter-kresge, #owl, #crown-merill, #banana-joe, #jrl-c9, #cowell-stevenson, #iveta, #truck-doordash").click( function(){
const college=$(this).attr("college");
   collegeScores[college]=collegeScores[college]+1;
   console.log(college);
$("#question04-options").show();
$("#question03-options").hide();
$("#question3").hide();
$("#question4").text('Whats Your Favorite Campus Animal?');

});


$("#turkey, #slug, #deer, #coyote, #koi, #raven, #crow, #mountain-lion, #rats, #fat-squirrel").click( function(){
const college=$(this).attr("college");
   collegeScores[college]=collegeScores[college]+1;
   console.log(college);
$("#question05-options").show();
$("#question04-options").hide();
$("#question4").hide();
$("#question5").text('What / Where Is Your Favorite Study Spot?');

});


$("#mchenry, #sne, #dininghall, #nature, #page-smith, #empty-class, #no-study, #apt,#cafe, #off-campus").click( function(){
const college=$(this).attr("college");
   collegeScores[college]=collegeScores[college]+1;
   console.log(college);
$("#question05-options").show();
$("#question04-options").hide();
$("#question4").hide();
$("#question5").text('What / Where Is Your Favorite Study Spot?');

});

$("#video-games, #nothing, #with-friends, #mold, #noisy-dorm, #thoughts-existence, #going-out, #situation, #greening-out, #homework").click( function(){
const college=$(this).attr("college");
   collegeScores[college]=collegeScores[college]+1;
   console.log(college);
$("#question06-options").show();
$("#question05-options").hide();
$("#question5").hide();
$("#question6").text('What Keeps You Up At Night?');

});


// let winner=collegeScores.indexOf(Math.max(collegeScores));
// $("#result").css("background", winner+".jpg")

// Below is what we need to put in HTML, but I removed it temporarily so that it doesn't show up on the HTML webpage
// <div id="College 0">
// <h1>You Got</h2>
// <h2>Porter College!!</2>
// <h3>You got this because you enjoy most of the stuff a student from that campus likes! This means you also may be artsy.</h3> 