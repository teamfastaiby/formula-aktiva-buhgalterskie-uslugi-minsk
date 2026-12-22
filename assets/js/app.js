(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$(".bg"), nav=$(".nav");
  if(bg&&nav){
    bg.addEventListener("click",function(){nav.classList.toggle("open")});
    $$(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
  }

  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},
      {rootMargin:"0px 0px -6% 0px",threshold:.04});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  /* баланс в герое: колонки съезжаются, знак «=» появляется */
  var bal=$(".bal"), eq=$(".bal__eq");
  if(bal){
    var go=function(){ bal.classList.add("in"); if(eq) eq.classList.add("in"); };
    if("IntersectionObserver" in window){
      var ob=new IntersectionObserver(function(es){es.forEach(function(e){
        if(e.isIntersecting){ go(); ob.unobserve(e.target); }})},{threshold:.2});
      ob.observe(bal);
    } else { go(); }
  }

  $$(".fq__q").forEach(function(b){
    b.addEventListener("click",function(){
      var box=b.parentNode, a=$(".fq__a",box), open=box.classList.toggle("on");
      a.style.maxHeight=open?(a.scrollHeight+"px"):"0px";
      b.setAttribute("aria-expanded",open?"true":"false");
    });
  });

  /* режимы налогообложения: УСН / ОСН */
  var tabs=$$(".tabs button"), panes=$$(".mode__t");
  if(tabs.length){
    tabs.forEach(function(t,i){
      t.addEventListener("click",function(){
        tabs.forEach(function(x){x.classList.remove("on");x.setAttribute("aria-selected","false")});
        panes.forEach(function(p){p.classList.remove("on")});
        t.classList.add("on"); t.setAttribute("aria-selected","true");
        if(panes[i]) panes[i].classList.add("on");
      });
    });
  }
})();
