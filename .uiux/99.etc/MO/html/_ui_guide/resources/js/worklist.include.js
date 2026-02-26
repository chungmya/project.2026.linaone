/**
 * worklist.include
 * --------------------------------------
**/



/**
 * INCLUDE (InfoSection >> LinkInfo)
 * --------------------------------------
 **/
function incLinkInfo(){
	var path_PC        = '../../../PC/html/_ui_guide/';
	var path_MO        = '../../../MO/html/_ui_guide/';
	var path_WORKGUIDE = '../../../WORKGUIDE/html/_ui_guide/';

	var str=''
		+'<table>'
		+'	<caption>Link info</caption>'
		+'	<colgroup><col width="100px" /><col width="auto" /></colgroup>'
		+'	<tbody>'
		+'		<tr>'
		+'			<th scope="row" rowspan="2">PROJECT</th>'
		+'			<td class="tobe_section">'
		+'				<div class="pc">'
		+'					<a href="'+path_PC+'worklist.html" class="btn btn_front"><span>PC</span></a>'
		+'					<a href="'+path_PC+'worklist.guide.html" class="btn btn_guide"><span>Guide</span></a>'
		+'					<a href="'+path_PC+'worklist.directory.html" class="btn btn_directory"><span>Dir</span></a>'
		+'					<a href="'+path_PC+'worklist.todo.html" class="btn btn_todo"><span>Todo</span></a>'
		+'				</div>'
		+'			</td>'
		+'		</tr>'
		+'		<tr>'
		+'			<td class="tobe_section">'
		+'				<div class="mo">'
		+'					<a href="'+path_MO+'worklist.html" class="btn btn_front"><span>MO</span></a>'
		+'					<a href="'+path_MO+'worklist.guide.html" class="btn btn_guide"><span>Guide</span></a>'
		+'					<a href="'+path_MO+'worklist.directory.html" class="btn btn_directory"><span>Dir</span></a>'
		+'					<a href="'+path_MO+'worklist.todo.html" class="btn btn_todo"><span>Todo</span></a>'
		+'				</div>'
		+'			</td>'
		+'		</tr>'
		// +'		<tr>'
		// +'			<th scope="row">GUIDE</th>'
		// +'			<td class="workguide_section">'
		// +'				<div>'
		// +'					<a href="'+path_WORKGUIDE+'worklist.html" class="btn btn_work"><span>WORK</span></a>'
		// +'					<a href="'+path_WORKGUIDE+'worklist.guide.html" class="btn btn_guide"><span>Guide</span></a>'
		// +'					<a href="'+path_WORKGUIDE+'worklist.directory.html" class="btn btn_directory"><span>Dir</span></a>'
		// +'					<a href="'+path_WORKGUIDE+'worklist.todo.html" class="btn btn_todo"><span>Todo</span></a>'
		// +'				</div>'
		// +'			</td>'
		// +'		</tr>'
		+'		<tr>'
		+'			<th scope="row">Util</th>'
		+'			<td class="etc_section">'
		+'				<div>'
		+'					<a href="'+path_PC+'tools.table.html" class="btn" target="_blank"><span>Data</span></a>'
		+'					<a href="'+path_PC+'tools.svg.html" class="btn" target="_blank"><span>Svg</span></a>'
		+'					<a href="'+path_PC+'worklist.check.html" class="btn btn_check"><span>Check</span></a>'
		+'				</div>'
		+'			</td>'
		+'		</tr>'
		+'	</tbody>'
		+'</table>'
	;

	document.write(str);
}



/**
 * INCLUDE (Table >> Thead)
 * --------------------------------------
 **/
function incThead(){
	var pageType = document.body.getAttribute('data-page');
	var str = '';

	if(pageType == 'worklist'){
		str=''
			+'<caption>작업 리스트: worklist</caption>'
			+'<colgroup>'
			+'	<col class="num" 				style="width:35px"	 	/> 		<!-- 번호 -->'
			+'	<col class="depth2" 		style="width:7%"		 	/> 		<!-- 2Depth -->'
			+'	<col class="depth3" 		style="width:8%"		 	/> 		<!-- 3Depth -->'
			+'	<col class="depth4" 		style="width:10%"		 	/> 		<!-- 4Depth -->'
			+'	<col class="depth5" 		style="width:10%"		 	/> 		<!-- 5Depth -->'
			+'	<col class="depth6" 		style="width:8%"		 	/> 		<!-- 6Depth -->'
			+'	<col class="page" 			style="width:8%"		 	/> 		<!-- 화면명 -->'
			+'	<col class="path" 			style="width:120px"	 	/> 		<!-- 화면 ID -->'
			+'	<col class="type" 			style="width:58px"		/> 		<!-- Type -->'
			+'	<col class="planner" 		style="width:60px"		/> 		<!-- 기획 -->'
			+'	<col class="designer"		style="width:60px"		/> 		<!-- 디자인 -->'
			+'	<col class="corder" 		style="width:60px"		/> 		<!-- 담당자 -->'
			+'	<col class="ddate" 			style="width:60px"		/> 		<!-- 예정일 -->'
			+'	<col class="rdate" 			style="width:60px"		/> 		<!-- 완료일 -->'
			+'	<col class="pdate" 			style="width:70px"		/> 		<!-- 검수대상 -->'
			+'	<col class="mdate" 			style="width:70px"		/> 		<!-- 고객검수 -->'
			+'	<col class="tag" 				style="width:9%"		 	/> 		<!-- Tag -->'
			+'	<col class="log" 				style="width:auto"		/> 		<!-- Log -->'
			+'</colgroup>'
			+'<thead>'
			+'	<tr>'
			+'		<th class="num"  			scope="col">No</th>'
			+'		<th class="depth2"  	scope="col">2Depth</th>'
			+'		<th class="depth3"  	scope="col">3Depth</th>'
			+'		<th class="depth4"  	scope="col">4Depth</th>'
			+'		<th class="depth5"  	scope="col">	5Depth</th>'
			+'		<th class="depth6"  	scope="col">6Depth</th>'
			+'		<th class="page"  		scope="col">Page</th>'
			+'		<th class="path"  		scope="col">Path</th>'
			+'		<th class="type"  		scope="col">Type</th>'
			+'		<th class="planner"  	scope="col">기획</th>'
			+'		<th class="designer"	scope="col">디자인</th>'
			+'		<th class="corder"  	scope="col">담당자</th>'
			+'		<th class="ddate"  		scope="col">예정</th>'
			+'		<th class="rdate"  		scope="col">완료</th>'
			+'		<th class="pdate"  		scope="col">검수대상</th>'
			+'		<th class="mdate"  		scope="col">고객검수</th>'
			+'		<th class="tag"  			scope="col">Tag</th>'
			+'		<th class="log"  			scope="col">Log</th>'
			+'	</tr>'
			+'</thead>'
		;
	}

	else if(pageType == 'guide'){
		str=''
			+'<caption>작업 리스트: guide</caption>'
			+'<colgroup>'
			+'	<col class="num" 				style="width:3%" 			/> 		<!-- 번호 -->'
			+'	<col class="depth2" 		style="width:11%" 		/> 		<!-- 2Depth -->'
			+'	<col class="depth3" 		style="width:11%" 		/> 		<!-- 3Depth -->'
			+'	<col class="depth4" 		style="width:11%" 		/> 		<!-- 4Depth -->'
			+'	<col class="depth5" 		style="width:11%" 		/> 		<!-- Page -->'
			+'	<col class="path" 			style="width:9%" 			/> 		<!-- 경로 -->'
			+'	<col class="corder" 		style="width:60px" 		/> 		<!-- 담당자 -->'
			+'	<col class="rdate" 			style="width:60px" 		/> 		<!-- Date -->'
			+'	<col class="info" 			style="width:12%" 		/> 		<!-- Info -->'
			+'	<col class="tag" 				style="width:12%" 		/> 		<!-- Tag -->'
			+'	<col class="log" 				style="width:auto" 		/> 		<!-- Log -->'
			+'</colgroup>'
			+'<thead>'
			+'	<tr>'
			+'		<th class="num"				scope="col">No</th>'
			+'		<th class="depth2" 		scope="col">2Depth</th>'
			+'		<th class="depth3" 		scope="col">3Depth</th>'
			+'		<th class="depth4" 		scope="col">4Depth</th>'
			+'		<th class="depth5" 		scope="col">Page</th>'
			+'		<th class="path" 			scope="col">Path</th>'
			+'		<th class="corder" 		scope="col">담당자</th>'
			+'		<th class="rdate" 		scope="col">Date</th>'
			+'		<th class="info" 			scope="col">Info</th>'
			+'		<th class="tag" 			scope="col">Tag</th>'
			+'		<th class="log" 			scope="col">Log</th>'
			+'	</tr>'
			+'</thead>'
		;
	}

	else if(pageType == 'todo'){
		str=''
			+'<caption>작업 리스트: todo</caption>'
			+'<colgroup>'
			+'	<col class="num" 				style="width:35px" 		/> 		<!-- 번호 -->'
			+'	<col class="id" 				style="width:60px" 		/> 		<!-- index -->'
			+'	<col class="depth2" 		style="width:7%" 			/> 		<!-- Cate -->'
			+'	<col class="depth3" 		style="width:25%" 		/> 		<!-- Description -->'
			+'	<col class="path" 			style="width:20%" 		/> 		<!-- path -->'
			+'	<col class="request" 		style="width:60px" 		/> 		<!-- 요청자 -->'
			+'	<col class="corder" 		style="width:60px" 		/> 		<!-- 담당자 -->'
			+'	<col class="ddate" 			style="width:60px" 		/> 		<!-- 요청일 -->'
			+'	<col class="rdate" 			style="width:60px" 		/> 		<!-- 완료일 -->'
			+'	<col class="tag" 				style="width:10%" 		/> 		<!-- Tag -->'
			+'	<col class="log" 				style="width:auto" 		/> 		<!-- Log -->'
			+'</colgroup>'
			+'<thead>'
			+'	<tr>'
			+'		<th class="num"  			scope="col">No</th>'
			+'		<th class="id"  			scope="col">ID</th>'
			+'		<th class="depth2"  	scope="col">Cate</th>'
			+'		<th class="depth3"  	scope="col">Description</th>'
			+'		<th class="path"  		scope="col">Path</th>'
			+'		<th class="plan"  		scope="col">요청자</th>'
			+'		<th class="corder"  	scope="col">담당자</th>'
			+'		<th class="ddate"  		scope="col">요청일</th>'
			+'		<th class="rdate"  		scope="col">완료일</th>'
			+'		<th class="tag"  			scope="col">Tag</th>'
			+'		<th class="log"  			scope="col">Log</th>'
			+'	</tr>'
			+'</thead>'
		;
	}

	else if(pageType == 'directory'){
		str=''
			+'<caption>작업 리스트: directory</caption>'
			+'<colgroup>'
			+'	<col class="num" 				style="width:3%" 			/> 		<!-- 번호 -->'
			+'	<col class="depth2" 		style="width:7%" 			/> 		<!-- 2Depth -->'
			+'	<col class="depth3" 		style="width:7%" 			/> 		<!-- 3Depth -->'
			+'	<col class="depth4" 		style="width:7%" 			/> 		<!-- 4Depth -->'
			+'	<col class="depth5" 		style="width:7%" 			/> 		<!-- 5Depth -->'
			+'	<col class="depth6" 		style="width:7%" 			/> 		<!-- 6Depth -->'
			+'	<col class="type" 			style="width:60px" 		/> 		<!-- Type -->'
			+'	<col class="path" 			style="width:120px" 	/> 		<!-- path -->'
			+'	<col class="path2" 			style="width:120px" 	/> 		<!-- path2 -->'
			+'	<col class="corder" 		style="width:60px" 		/> 		<!-- 담당자 -->'
			+'	<col class="rdate" 			style="width:60px" 		/> 		<!-- 작업일 -->'
			+'	<col class="info" 			style="width:15%" 		/> 		<!-- Tag -->'
			+'	<col class="tag" 				style="width:11%" 		/> 		<!-- Tag -->'
			+'	<col class="log" 				style="width:auto" 		/> 		<!-- Log -->'
			+'</colgroup>'
			+'<thead>'
			+'	<tr>'
			+'		<th class="num"  			scope="col">No</th>'
			+'		<th class="depth2"  	scope="col">2Depth</th>'
			+'		<th class="depth3"  	scope="col">3Depth</th>'
			+'		<th class="depth4"  	scope="col">4Depth</th>'
			+'		<th class="depth5"  	scope="col">5Depth</th>'
			+'		<th class="depth6"  	scope="col">6Depth</th>'
			+'		<th class="type"  		scope="col">Type</th>'
			+'		<th class="path"  		scope="col">Path</th>'
			+'		<th class="path2"  		scope="col">Path2</th>'
			+'		<th class="corder"  	scope="col">담당자</th>'
			+'		<th class="rdate"  		scope="col">작업일</th>'
			+'		<th class="info"  		scope="col">Info</th>'
			+'		<th class="tag"  			scope="col">Tag</th>'
			+'		<th class="log"  			scope="col">Log</th>'
			+'	</tr>'
			+'</thead>'
		;
	}

	else if(pageType == 'check'){
		str=''
			+'<caption>작업 리스트: check</caption>'
			+'<colgroup>'
			+'	<col class="num" 				style="width:2%" 			/> 		<!-- 번호 -->'
			+'	<col class="path" 			style="width:3%" 			/> 		<!-- 2Depth -->'
			+'	<col class="depth2" 		style="width:8%" 			/> 		<!-- 3Depth -->'
			+'	<col class="depth3" 		style="width:8%" 			/> 		<!-- 4Depth -->'
			+'	<col class="depth4" 		style="width:8%" 			/> 		<!-- 5Depth -->'
			+'	<col class="type" 			style="width:60px" 		/> 		<!-- 5Depth -->'
			+'	<col class="page" 			style="width:20%" 		/> 		<!-- Page -->'
			// +'	<col class="path" 			style="width:9%" 			/> 		<!-- 경로 -->'
			+'	<col class="corder" 		style="width:60px" 		/> 		<!-- 작성자 -->'
			+'	<col class="rdate" 			style="width:60px" 		/> 		<!-- Date -->'
			+'	<col class="info" 			style="width:15%" 		/> 		<!-- Info -->'
			+'	<col class="tag" 				style="width:14%" 		/> 		<!-- Tag -->'
			+'	<col class="log" 				style="width:auto" 		/> 		<!-- Log -->'
			+'</colgroup>'
			+'<thead>'
			+'	<tr>'
			+'		<th class="num"				scope="col">No</th>'
			+'		<th class="path" 			scope="col">ID</th>'
			+'		<th class="depth2" 		scope="col">D2</th>'
			+'		<th class="depth3" 		scope="col">D3</th>'
			+'		<th class="depth4" 		scope="col">D4</th>'
			+'		<th class="type" 			scope="col">Type</th>'
			+'		<th class="page" 			scope="col">내용</th>'
			// +'		<th class="path" 			scope="col">Path</th>'
			+'		<th class="corder" 		scope="col">확인자</th>'
			+'		<th class="rdate" 		scope="col">확인일</th>'
			+'		<th class="info" 			scope="col">Etc</th>'
			+'		<th class="tag" 			scope="col">Tag</th>'
			+'		<th class="log" 			scope="col">Log</th>'
			+'	</tr>'
			+'</thead>'
		;
	}

	document.write(str);
}



/**
 * Worklist Setting
 * --------------------------------------
 * 'O': 	Disibled Checked
 * 'X': 	Disibled Unchecked
 * true: 	Enabled Checked
 * false or blank: Enabled Unchecked
 **/
$(document).ready(function() {
	var pageType = document.body.getAttribute('data-page');

	var pageOption = {
		version : 'worklist'
		, desktop: {
			setting: {
				data: [
					'O'//Basic
					, true//GNB Depth2
					, true//Table Folding
					, true//Filter
				]
				, option:[
					true//Component
					, true//Quick
					, true//ID Split
					, false//Page Scroll
				]
				, search:[
					'X'//No
					, 'X'//2Depth
					, 'X'//3Depth
					, 'X'//4Depth
					, 'X'//5Depth
					, 'X'//6Depth
					, 'X'//Page
					, 'X'//Path
					, true//Type
					, true//기획
					, true//디자인
					, true//담당자
					, true//예정
					, true//완료
					, false//검수대상
					, false//고객검수
					, true//Tag
					, true//Log
				]
				, table :[
					'O'//No
					, 'O'//2Depth
					, true//3Depth
					, true//4Depth
					, true//5Depth
					, true//6Depth
					, false//Page
					, 'O'//Path
					, true//Type
					, false//기획
					, false//디자인
					, true//담당자
					, true//예정
					, true//완료
					, false//검수대상
					, false//고객검수
					, true//Tag
					, true//Log
				]
			}
		}
		, mobile : {
			setting:{
				data:['O', 'X', false, false]//Basic, GNB Depth2, Table Folding, Filter
				, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
				, search:[
					'X'//No
					, 'X'//2Depth
					, 'X'//3Depth
					, 'X'//4Depth
					, 'X'//5Depth
					, 'X'//6Depth
					, 'X'//Page
					, 'X'//Path
					, 'X'//Type
					, 'X'//기획
					, 'X'//디자인
					, 'X'//담당자
					, 'X'//예정
					, 'X'//완료
					, 'X'//검수대상
					, 'X'//고객검수
					, 'X'//Tag
					, 'X'//Log
				]
				, table: [
					'O'//No
					, 'O'//2Depth
					, false//3Depth
					, false//4Depth
					, false//5Depth
					, false//6Depth
					, true//Page
					, 'O'//Path
					, false//Type
					, false//기획
					, false//디자인
					, false//담당자
					, false//예정
					, false//완료
					, false//검수대상
					, false//고객검수
					, false//Tag
					, false//Log
				]
			}
			, headerFolding :{
				headerClose:true
			}
		}
	}

	if(pageType === "guide"){
		pageOption = {
			version : 'worklist.guide'
			, desktop:{
				setting:{
					data:['O', false, true, true]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, 'X'//2D
						, 'X'//3D
						, 'X'//4D
						, 'X'//page
						, 'X'//path
						, true//담당자
						, true//Date
						, false//Info
						, false//Tag
						, true//Log
					]
					, table :[
						'O'//No
						, 'O'//2D
						, true//3D
						, true//4D
						, true//page
						, true//path
						, true//담당자
						, true//Date
						, true//Info
						, false//Tag
						, true//Log
					]
				}
			}
			, mobile : {
				setting:{
					data:['O', 'X', false, false]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, 'X'//2D
						, 'X'//3D
						, 'X'//4D
						, 'X'//page
						, 'X'//path
						, 'X'//담당자
						, 'X'//Date
						, 'X'//Info
						, 'X'//Tag
						, 'X'//Log
					]
					, table :[
						'O'//No
						, 'O'//2D
						, false//3D
						, false//4D
						, true//page
						, true//path
						, false//담당자
						, false//Date
						, false//Info
						, false//Tag
						, false//Log
					]
				}
				, headerFolding :{
					headerClose:true
				}
			}
		}
	}

	else if(pageType === "todo"){
		pageOption = {
			version : 'worklist.todo'
			, desktop:{
				setting:{
					data:['O', false, false, true]//Basic, GNB Depth2, Table Folding, Filter
					, option:[true, true, true, true]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, 'X'//ID
						, 'X'//Cate
						, 'X'//내용
						, false//path
						, true//요청자
						, true//담당자
						, true//요청일
						, true//완료일
						, true//Tag
						, true//Log
					]
					, table :[
						'O'//No
						, 'O'//ID
						, true//Cate
						, true//내용
						, true//path
						, true//요청자
						, true//담당자
						, true//요청일
						, true//완료일
						, true//Tag
						, true//Log
					]
				}
			}
			, mobile : {
				setting:{
					data:['O', 'X', false, false]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, 'X'//ID
						, 'X'//Cate
						, 'X'//내용
						, 'X'//path
						, 'X'//요청자
						, 'X'//담당자
						, 'X'//요청일
						, 'X'//완료일
						, 'X'//Tag
						, 'X'//Log
					]
					, table :[
						'O'//No
						, 'O'//ID
						, false//Cate
						, false//내용
						, false//path
						, true//요청자
						, false//담당자
						, false//요청일
						, false//완료일
						, false//Tag
						, false//Log
					]
				}
				, headerFolding :{
					headerClose:true
				}
			}
		}
	}

	else if(pageType === "directory"){
		pageOption = {
			version : 'worklist.directory'
			, desktop:{
				setting:{
					data:['O', false, true, false]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, 'X'//2D
						, 'X'//3D
						, 'X'//4D
						, 'X'//5D
						, 'X'//6D
						, true//Type
						, 'X'//path
						, 'X'//path2
						, true//담당
						, true//완료
						, true//Info
						, true//Tag
						, true//Log
					]
					, table :[
						'O'//No
						, 'O'//2D
						, true//3D
						, true//4D
						, true//5D
						, true//6D
						, true//Type
						, true//path
						, true//path2
						, true//담당
						, true//완료
						, true//Info
						, true//Tag
						, true//Log
					]
				}
			}
			, mobile : {
				setting:{
					data:['O', 'X', false, false]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, 'X'//2D
						, 'X'//3D
						, 'X'//4D
						, 'X'//5D
						, 'X'//6D
						, 'X'//Type
						, 'X'//path
						, 'X'//path2
						, 'X'//담당
						, 'X'//완료
						, true//Info
						, true//Tag
						, true//Log
					]
					, table :[
						'O'//No
						, 'O'//2D
						, true//3D
						, true//4D
						, true//5D
						, true//6D
						, true//Type
						, true//path
						, true//path2
						, true//담당
						, true//완료
						, true//Info
						, true//Tag
						, true//Log
					]
				}
				, headerFolding :{
					headerClose:true
				}
			}
		}
	}

	else if(pageType === "check"){
		pageOption = {
			version : 'worklist.check'
			, desktop:{
				setting:{
					data:['O', false, true, true]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, true//id
						, false//2D
						, false//3D
						, false//4D
						, true//type
						, 'X'//page
						, true//담당자
						, true//Date
						, 'X'//Info
						, true//Tag
						, true//Log
					]
					, table :[
						'O'//No
						, 'O'//id
						, 'O'//2D
						, true//3D
						, true//4D
						, true//type
						, true//page
						, true//담당자
						, true//Date
						, true//Info
						, true//Tag
						, true//Log
					]
				}
			}
			, mobile : {
				setting:{
					data:['O', 'X', false, false]//Basic, GNB Depth2, Table Folding, Filter
					, option:[false, true, false, false]//Component, Quick, ID Split, Page Scroll
					, search:[
						'X'//No
						, true//id
						, 'X'//2D
						, 'X'//3D
						, 'X'//4D
						, 'X'//type
						, 'X'//page
						, 'X'//담당자
						, 'X'//Date
						, 'X'//Info
						, 'X'//Tag
						, 'X'//Log
					]
					, table :[
						'O'//No
						, 'O'//id
						, 'O'//2D
						, false//3D
						, false//4D
						, false//type
						, true//page
						, false//담당자
						, false//Date
						, false//Info
						, false//Tag
						, false//Log
					]
				}
				, headerFolding :{
					headerClose:true
				}
			}
		}
	}

	Worklist.initModule(pageOption);
});

