let question=[
	{
		question:"who won the fifa world cup in 2022",
	    options:["france","argentina","brazil","germany"],
	    answer:"argentina"
	},
	{
		question:"who won the icc world cup in 2011",
		options:["india","england","australia","pakistan"],
		answer:"india"
	},
	{
		question:"who won the golden boot in 2022 world cup",
		options:["messi","kane","ronaldo","mbappe"],
		answer:"mbappe"
	},
	{
		question:"who scored more two hundreds in odi cricket",
		options:["virat","ricky ponting","rohit","sachin"],
		answer:"rohit"
	}
]


let currentquestion=0;
let score=0;
function showquestion(){
	let q=question[currentquestion];

	document.getElementById("question").innerText=q.question;
	document.getElementById("opt1").innerText=q.options[0];
	document.getElementById("opt2").innerText=q.options[1];
    document.getElementById("opt3").innerText=q.options[2];
    document.getElementById("opt4").innerText=q.options[3];
}
showquestion();
function checkanswer(selected,btn){
	document.getElementById("opt1").disabled=true;
	document.getElementById("opt2").disabled=true;
	document.getElementById("opt3").disabled=true;
	document.getElementById("opt4").disabled=true;
	let correct=question[currentquestion].answer;
	if (selected==correct){
		score++;
		btn.style.backgroundColor="green";
		document.getElementById("score").innerText="score :"+score;
	}else{
		btn.style.backgroundColor="red";
		let buttons=[
			document.getElementById("opt1"),
			document.getElementById("opt2"),
			document.getElementById("opt3"),
			document.getElementById("opt4")
		];
		buttons.forEach(function(button){
			if(button.innerText==correct){
				button.style.backgroundColor="green";
			}
		})
	}
}

document.getElementById("next").onclick=function(){
	document.getElementById("opt1").disabled=false;
	document.getElementById("opt2").disabled=false;
	document.getElementById("opt3").disabled=false;
	document.getElementById("opt4").disabled=false;
	document.getElementById("opt1").style.backgroundColor="";
	document.getElementById("opt2").style.backgroundColor="";
	document.getElementById("opt3").style.backgroundColor="";
	document.getElementById("opt4").style.backgroundColor="";
	currentquestion++;
	if(currentquestion<question.length){
		showquestion();
	}
	else{
		document.getElementById("question").innerText="Quiz completed";
		document.getElementById("opt1").style.display="none";
        document.getElementById("opt2").style.display="none";
        document.getElementById("opt3").style.display="none";
        document.getElementById("opt4").style.display="none";
        document.getElementById("next").style.display="none";
        document.getElementById("score").innerText="final score :"+score+" out of "+question.length;
    }
};
document.getElementById("restart").onclick=function()
{
	currentquestion=0;
	score=0;
	document.getElementById("opt1").style.display="block";
	document.getElementById("opt2").style.display="block";
	document.getElementById("opt3").style.display="block";
	document.getElementById("opt4").style.display="block";
	document.getElementById("next").style.display="inline-block";


	document.getElementById("opt1").style.backgroundColor="";
	document.getElementById("opt2").style.backgroundColor="";
	document.getElementById("opt3").style.backgroundColor="";
	document.getElementById("opt4").style.backgroundColor="";
    


    document.getElementById("opt1").disabled=false;
    document.getElementById("opt2").disabled=false;
    document.getElementById("opt3").disabled=false;
    document.getElementById("opt4").disabled=false;


    document.getElementById("score").innerText="score :0";

    showquestion();
};
	








