(() => {
  const cfg = window.MOVIEFLIX_CONFIG || {};
  const KEY = cfg.TMDB_API_KEY || "";
  const BASE = "https://api.themoviedb.org/3";
  const IMG = "https://image.tmdb.org/t/p/";
  const ready = () => KEY && !KEY.includes("PASTE_");
  async function request(path, params={}) {
    if (!ready()) throw new Error("Add your TMDB API key in config.js first.");
    const url = new URL(BASE + path);
    Object.entries(params).forEach(([k,v]) => v !== undefined && v !== "" && url.searchParams.set(k,v));
    url.searchParams.set("api_key", KEY);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`TMDB error ${res.status}`);
    return res.json();
  }
  window.MF = {
    ready, img:(path,size="w500")=>path?IMG+size+path:"",
    trending:(page=1)=>request("/trending/all/week",{page}),
    popularMovies:(page=1)=>request("/movie/popular",{page}),
    popularTV:(page=1)=>request("/tv/popular",{page}),
    search:(q,page=1,type="multi")=>request("/search/"+type,{query:q,page,include_adult:false}),
    details:(id,type="movie")=>request(`/${type}/${id}`,{append_to_response:"videos,credits,similar,recommendations"}),
    discover:(type="movie",page=1,genre="",year="",sort="popularity.desc",provider="",region="PK",country="")=>request(`/discover/${type}`,{page,sort_by:sort,with_genres:genre,primary_release_year:year,with_origin_country:country,with_watch_providers:provider,watch_region:region}),
    countries:()=>request("/configuration/countries"),
    genres:(type="movie")=>request(`/genre/${type}/list`),
    providers:(type="movie",region="PK")=>request(`/watch/providers/${type}`,region?{watch_region:region}:{}),
    trailer:(data)=>data?.videos?.results?.find(v=>v.site==="YouTube"&&v.type==="Trailer"&&v.official)?.key || data?.videos?.results?.find(v=>v.site==="YouTube"&&v.type==="Trailer")?.key || ""
  };
})();