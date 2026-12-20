/ Bite & Sting Emergency Assistance System - Core C++17 Engine
// Synchronized 1:1 with js/app.js (species, lexicon, scoring weights, safety rule, Dijkstra routing).
//
// Build: g++ -std=c++17 -O2 -Wall -o engine engine.cpp
// Run:   ./engine
//        ./engine "fat brown snake with chain patches hissing in the field"
//        ./engine --exclude "District Hospital" "black snake with a hood"

#include <algorithm>
#include <cassert>
#include <cctype>
#include <iomanip>
#include <iostream>
#include <limits>
#include <map>
#include <optional>
#include <queue>
#include <set>
#include <string>
#include <utility>
#include <vector>

using namespace std;

enum class Venom { Neuro, Hemo, Mild, None, Unknown };

string venomLabel(Venom v) {
    switch (v) {
        case Venom::Neuro:   return "Venomous: Neurotoxic (nerves & breathing)";
        case Venom::Hemo:    return "Venomous: Hemotoxic (blood clotting)";
        case Venom::Mild:    return "Mild venom: Low risk";
        case Venom::None:    return "Likely non-venomous";
        default:             return "Uncertain: Treated as venomous";
    }
}

int dangerRank(Venom v) {
    switch (v) {
        case Venom::Neuro: return 3;
        case Venom::Hemo:  return 2;
        case Venom::Mild:  return 1;
        default:           return 0;
    }
}

struct Species {
    string id, name, local;
    Venom venom;
    vector<string> colors, pattern;
    string size, thick;
    bool hood;
    string sound;
    vector<string> habitat;
    string time;
    bool painless;
    string lookalike;
};

const vector<Species> SPECIES = {
    {"krait","Common Krait","Karait",Venom::Neuro,{"black","white"},{"bands"},"medium","thin",false,"none",{"house","field"},"night",true,"wolf"},
    {"cobra","Spectacled Cobra","Nag",Venom::Neuro,{"brown","black","yellow","tan"},{"plain"},"large","medium",true,"hiss",{"field","house","grass"},"both",false,"ratsnake"},
    {"russell","Russell's Viper","Daboia",Venom::Hemo,{"brown","tan","yellow"},{"chain"},"medium","thick",false,"hiss",{"field","grass"},"night",false,"sandboa"},
    {"sawscaled","Saw-scaled Viper","Phoorsa",Venom::Hemo,{"brown","grey","tan"},{"zigzag"},"small","medium",false,"rasp",{"rocks","field"},"night",false,""},
    {"bkrait","Banded Krait","",Venom::Neuro,{"yellow","black"},{"bands"},"large","medium",false,"none",{"field","water"},"night",true,""},
    {"ratsnake","Indian Rat Snake","Dhaman",Venom::None,{"brown","olive","yellow","black"},{"plain","bands"},"large","medium",false,"none",{"field","house","water"},"day",false,"cobra"},
    {"wolf","Common Wolf Snake","",Venom::None,{"brown","grey","white"},{"bands"},"small","thin",false,"none",{"house","rocks"},"night",false,"krait"},
    {"keelback","Checkered Keelback","",Venom::None,{"olive","yellow","black"},{"checkered","spots"},"medium","medium",false,"none",{"water","field"},"day",false,""},
    {"sandboa","Common Sand Boa","Do-muha",Venom::None,{"brown","tan"},{"chain"},"small","thick",false,"none",{"field","grass"},"night",false,"russell"},
    {"vine","Green Vine Snake","",Venom::Mild,{"green"},{"plain"},"medium","thin",false,"none",{"trees","grass"},"day",false,""},
    {"python","Indian Rock Python","Ajgar",Venom::None,{"brown","tan","yellow"},{"chain"},"large","thick",false,"hiss",{"field","water","rocks"},"night",false,""},
    {"blind","Brahminy Blind Snake","",Venom::None,{"black","brown"},{"plain"},"small","thin",false,"none",{"house","field"},"night",false,""}
};

struct Clues {
    vector<string> colors, pattern, habitat, symptoms;
    optional<string> thick, size, sound, time;
    optional<bool> hood;
    bool painless = false;
    bool empty() const {
        return colors.empty() && pattern.empty() && habitat.empty() && !thick && !size &&
               !sound && !time && !hood && !painless;
    }
};

using Lex = vector<pair<string, vector<string>>>;

string lower(string s) {
    for (auto& c : s) c = (char)tolower((unsigned char)c);
    return s;
}

bool hasPhrase(const string& text, const string& phrase) {
    size_t pos = 0;
    while ((pos = text.find(phrase, pos)) != string::npos) {
        bool leftOk  = pos == 0 || !isalpha((unsigned char)text[pos - 1]);
        size_t end   = pos + phrase.size();
        bool rightOk = end >= text.size() || !isalpha((unsigned char)text[end]);
        if (leftOk && rightOk) return true;
        ++pos;
    }
    return false;
}

bool anyOf(const string& t, const vector<string>& words) {
    return any_of(words.begin(), words.end(), [&](const string& w) { return hasPhrase(t, w); });
}

const Lex GROUP_WORDS = {
    {"snake",{"snake","snakes","saanp","sanp","serpent","cobra","krait","viper","python","nag"}},
    {"scorpion",{"scorpion","bichhu","bicchu","bichu","tail curled","curled tail","pincers"}},
    {"bee",{"bee","bees","wasp","wasps","hornet","hornets","madhumakhi","swarm","honeybee"}},
    {"dog",{"dog","dogs","kutta","puppy","stray dog"}},
    {"monkey",{"monkey","monkeys","bandar","langur"}},
    {"cat",{"cat","cats","billi","kitten"}},
    {"wild",{"jackal","fox","siyar","mongoose","bat"}},
    {"rat",{"rat","rats","mouse","chuha","rodent"}},
    {"centipede",{"centipede","kankhajura","many legs","lots of legs"}},
    {"caterpillar",{"caterpillar","caterpillars","hairy worm","sundi","hairy insect"}},
    {"ants",{"ant","ants","chinti","fire ants"}}
};

const Lex COLORS = {
    {"black",{"black","kala","kaala","blackish"}},
    {"brown",{"brown","bhura","brownish","mud coloured"}},
    {"grey",{"grey","gray","ash"}},
    {"yellow",{"yellow","peela","golden"}},
    {"green",{"green","hara"}},
    {"olive",{"olive","khaki"}},
    {"white",{"white","safed","cream"}},
    {"red",{"red","laal","orange","reddish"}},
    {"tan",{"tan","sandy","beige","light brown"}}
};

const Lex PATTERNS = {
    {"bands",{"band","bands","banded","ring","rings","ringed","line","lines","cross lines"}},
    {"spots",{"dot","dots","spot","spots","spotted","dotted"}},
    {"chain",{"chain","patch","patches","blotch","blotches","diamond","diamonds","circles"}},
    {"zigzag",{"zigzag","zig zag","zig-zag","wavy lines"}},
    {"stripes",{"stripe","stripes","striped","long lines"}},
    {"checkered",{"checked","checkered","chequered","checks","chessboard"}},
    {"plain",{"plain","no pattern","no marks","shiny","glossy","one colour","one color"}}
};

const Lex THICK = {
    {"thin",{"thin","slim","skinny","patla","slender","like a rope","like a string"}},
    {"thick",{"fat","thick","mota","stout","heavy","chubby"}}
};

const Lex SIZE = {
    {"small",{"small","tiny","short","chhota","baby","little"}},
    {"large",{"long","big","huge","large","bada","very long"}}
};

const Lex SOUND = {
    {"hiss",{"hiss","hissing","hissed","pressure cooker"}},
    {"rasp",{"rasp","rasping","sizzling","sizzle","rustling","frying sound","saw sound"}}
};

const Lex HABITAT = {
    {"house",{"house","home","room","floor","bed","kitchen","inside","indoors","mat"}},
    {"field",{"field","farm","khet","paddy","crop","crops","sugarcane"}},
    {"water",{"water","pond","river","canal","stream"}},
    {"rocks",{"rock","rocks","stone","stones","wall","brick","bricks"}},
    {"trees",{"tree","trees","branch","bush","bushes","hedge"}},
    {"grass",{"grass","tall grass","haystack"}}
};

const Lex TIME = {
    {"night",{"night","dark","sleeping","asleep","evening","midnight"}},
    {"day",{"day","morning","afternoon","daytime","noon"}}
};

const vector<string> HOOD_YES = {"hood","phan","spread its neck","raised its head","stood up"};
const vector<string> HOOD_NO  = {"no hood","without hood"};
const vector<string> PAINLESS = {"painless","no pain","didn't hurt","did not hurt","didn't feel","did not feel"};

const Lex SYMPTOMS = {
    {"Swelling",{"swelling","swollen","suj"}},
    {"Bleeding",{"bleeding","blood"}},
    {"Drooping eyelids",{"drooping","droopy","eyes closing","heavy eyes"}},
    {"Vomiting",{"vomit","vomiting","ulti"}},
    {"Sweating",{"sweating","sweat"}},
    {"Breathing difficulty",{"breath","breathing","breathless"}},
    {"Burning pain",{"burning","jal raha","burns"}},
    {"Itching",{"itch","itching","itchy"}},
    {"Numbness",{"numb","numbness"}}
};

struct Parsed { string group; Clues clues; };

Parsed parse(const string& raw) {
    string t = lower(raw);
    Parsed out;
    for (auto& [g, words] : GROUP_WORDS) if (anyOf(t, words)) { out.group = g; break; }
    Clues& c = out.clues;
    for (auto& [k, w] : COLORS)   if (anyOf(t, w)) c.colors.push_back(k);
    for (auto& [k, w] : PATTERNS) if (anyOf(t, w)) c.pattern.push_back(k);
    for (auto& [k, w] : THICK)    if (anyOf(t, w)) c.thick = k;
    for (auto& [k, w] : SIZE)     if (anyOf(t, w)) c.size = k;
    for (auto& [k, w] : SOUND)    if (anyOf(t, w)) c.sound = k;
    for (auto& [k, w] : HABITAT)  if (anyOf(t, w)) c.habitat.push_back(k);
    for (auto& [k, w] : TIME)     if (anyOf(t, w)) c.time = k;
    for (auto& [k, w] : SYMPTOMS) if (anyOf(t, w)) c.symptoms.push_back(k);
    if (anyOf(t, HOOD_NO)) c.hood = false; else if (anyOf(t, HOOD_YES)) c.hood = true;
    c.painless = anyOf(t, PAINLESS);
    bool snakeish = !c.pattern.empty() || c.hood || c.sound || c.thick;
    if (out.group.empty() && snakeish) out.group = "snake";
    if (out.group.empty()) out.group = "unknown";
    return out;
}

bool contains(const vector<string>& v, const string& x) {
    return find(v.begin(), v.end(), x) != v.end();
}

optional<double> score(const Species& sp, const Clues& c) {
    double s = 0, mx = 0;
    if (!c.colors.empty()) {
        mx += 2;
        int hit = (int)count_if(c.colors.begin(), c.colors.end(), [&](auto& x) { return contains(sp.colors, x); });
        s += hit ? min(2.0, hit * 1.2) : -1.0;
    }
    if (!c.pattern.empty()) {
        mx += 3;
        bool hit = any_of(c.pattern.begin(), c.pattern.end(), [&](auto& p) { return contains(sp.pattern, p); });
        s += hit ? 3.0 : -1.5;
    }
    if (c.thick) { mx += 2; s += *c.thick == sp.thick ? 2.0 : (*c.thick == "medium" || sp.thick == "medium" ? -0.5 : -1.5); }
    if (c.size)  { mx += 1.5; s += *c.size == sp.size ? 1.5 : (*c.size == "medium" || sp.size == "medium" ? -0.3 : -1.0); }
    if (c.hood)  { mx += 5; s += *c.hood == sp.hood ? (*c.hood ? 5.0 : 1.0) : -5.0; }
    if (c.sound) { mx += 3; s += *c.sound == sp.sound ? 3.0 : (*c.sound == "none" ? 0.0 : -1.0); }
    if (!c.habitat.empty()) {
        mx += 1;
        s += any_of(c.habitat.begin(), c.habitat.end(), [&](auto& h) { return contains(sp.habitat, h); }) ? 1.0 : 0.0;
    }
    if (c.time) { mx += 1; s += sp.time == "both" ? 0.5 : (*c.time == sp.time ? 1.0 : -0.5); }
    if (c.painless) { mx += 3; s += sp.painless ? 3.0 : 0.0; }
    if (mx == 0) return nullopt;
    return clamp(s / mx, 0.0, 1.0);
}

struct Ranked { const Species* sp; double p; };

vector<Ranked> rankSpecies(const Clues& c) {
    vector<Ranked> r;
    for (auto& sp : SPECIES) r.push_back({&sp, score(sp, c).value_or(0.0)});
    stable_sort(r.begin(), r.end(), [](const Ranked& a, const Ranked& b) {
        if (a.p != b.p) return a.p > b.p;
        return dangerRank(a.sp->venom) > dangerRank(b.sp->venom);
    });
    return r;
}

Venom decideVenom(const Clues& c, const vector<Ranked>& r) {
    if (c.empty() || r.size() < 2) return Venom::Unknown;
    const auto& top = r[0];
    if (top.p < 0.75 || top.p - r[1].p < 0.15) return Venom::Unknown;
    if (top.sp->venom == Venom::None || top.sp->venom == Venom::Mild) {
        for (size_t i = 1; i < min<size_t>(3, r.size()); ++i)
            if (dangerRank(r[i].sp->venom) >= 2 && r[i].p >= top.p - 0.2) return Venom::Unknown;
    }
    return top.sp->venom;
}

string profileOf(const string& group) {
    if (group == "dog" || group == "cat" || group == "monkey" || group == "wild") return "rabies";
    return group;
}

vector<string> requirements(const string& group, Venom v) {
    string p = profileOf(group);
    if (p == "snake") {
        switch (v) {
            case Venom::Neuro: return {"ASV", "Ventilator"};
            case Venom::Hemo:  return {"ASV", "Lab"};
            case Venom::Mild:
            case Venom::None:  return {"Emergency"};
            default:           return {"ASV", "Ventilator", "Lab"};
        }
    }
    if (p == "rabies")   return {"Rabies vaccine", "RIG"};
    if (p == "scorpion") return {"Emergency", "ICU"};
    if (p == "unknown")  return {"ASV", "Ventilator", "Rabies vaccine"};
    return {"Emergency"};
}

struct Hospital { string name; int node; map<string, int> caps; };

struct Graph {
    vector<string> names;
    vector<vector<pair<int, double>>> adj;
    int add(const string& n) { names.push_back(n); adj.emplace_back(); return (int)names.size() - 1; }
    void road(int a, int b, double km) { adj[a].push_back({b, km}); adj[b].push_back({a, km}); }
};

struct Route { double km; vector<int> path; };

vector<Route> dijkstra(const Graph& g, int src) {
    const double INF = numeric_limits<double>::infinity();
    vector<double> dist(g.names.size(), INF);
    vector<int> prev(g.names.size(), -1);
    using QE = pair<double, int>;
    priority_queue<QE, vector<QE>, greater<QE>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : g.adj[u])
            if (d + w < dist[v]) { dist[v] = d + w; prev[v] = u; pq.push({dist[v], v}); }
    }
    vector<Route> out(g.names.size());
    for (size_t v = 0; v < g.names.size(); ++v) {
        out[v].km = dist[v];
        for (int x = (int)v; x != -1; x = prev[x]) out[v].path.push_back(x);
        reverse(out[v].path.begin(), out[v].path.end());
    }
    return out;
}

struct HospitalChoice { const Hospital* h = nullptr; Route route; vector<string> missingAtNearest; };

HospitalChoice matchHospital(const Graph& g, int victim, const vector<Hospital>& hs,
                             const vector<string>& need, const set<string>& exclude) {
    auto routes = dijkstra(g, victim);
    vector<const Hospital*> order;
    for (auto& h : hs) order.push_back(&h);
    sort(order.begin(), order.end(), [&](auto a, auto b) { return routes[a->node].km < routes[b->node].km; });
    HospitalChoice best;
    for (auto h : order) {
        if (exclude.count(h->name)) continue;
        vector<string> missing;
        for (auto& r : need) {
            auto it = h->caps.find(r);
            if (it == h->caps.end() || it->second <= 0) missing.push_back(r);
        }
        if (missing.empty()) { best.h = h; best.route = routes[h->node]; return best; }
        if (best.missingAtNearest.empty()) best.missingAtNearest = missing;
    }
    return best;
}

int etaMinutes(double km) { return (int)(km / 32.0 * 60.0 + 3.0 + 0.5); }

void buildDemo(Graph& g, vector<Hospital>& hs, int& victim) {
    victim       = g.add("Victim: Field 2");
    int chowk    = g.add("Village chowk");
    int junction = g.add("Highway junction");
    int town     = g.add("Block town");
    int bypass   = g.add("City bypass");
    int phc = g.add("PHC, Village Sector 4");
    int chc = g.add("Community Health Centre");
    int dh  = g.add("District Hospital");
    int mch = g.add("Medical College Hospital");
    g.road(victim, chowk, 1.2); g.road(chowk, phc, 2.0); g.road(chowk, junction, 4.3);
    g.road(junction, town, 3.0); g.road(town, chc, 1.0); g.road(junction, bypass, 7.9);
    g.road(bypass, dh, 5.0); g.road(bypass, mch, 17.6); g.road(town, dh, 11.0);
    hs = {
        {"PHC, Village Sector 4", phc, {{"Emergency",1},{"ASV",4},{"Rabies vaccine",1}}},
        {"Community Health Centre", chc, {{"Emergency",1},{"ASV",12},{"Lab",1},{"Rabies vaccine",1},{"RIG",1}}},
        {"District Hospital", dh, {{"Emergency",1},{"ASV",30},{"Ventilator",1},{"Lab",1},{"ICU",1},{"Rabies vaccine",1},{"RIG",1}}},
        {"Medical College Hospital", mch, {{"Emergency",1},{"ASV",45},{"Ventilator",1},{"Lab",1},{"ICU",1},{"Rabies vaccine",1},{"RIG",1}}}
    };
}

struct Decision {
    Parsed parsed;
    vector<Ranked> ranked;
    Venom venom = Venom::Unknown;
    vector<string> need;
    HospitalChoice hospital;
};

Decision run(const string& description, const set<string>& exclude = {}) {
    static Graph g; static vector<Hospital> hs; static int victim = -1;
    if (victim < 0) buildDemo(g, hs, victim);
    Decision d;
    d.parsed = parse(description);
    bool isSnake = d.parsed.group == "snake";
    if (isSnake) {
        d.ranked = rankSpecies(d.parsed.clues);
        d.venom = decideVenom(d.parsed.clues, d.ranked);
    }
    d.need = requirements(d.parsed.group, d.venom);
    d.hospital = matchHospital(g, victim, hs, d.need, exclude);

    auto join = [](const vector<string>& v) {
        string s;
        for (auto& x : v) s += (s.empty() ? "" : ", ") + x;
        return s.empty() ? "-" : s;
    };
    cout << "\nDescription: \"" << description << "\"\n";
    cout << "Group: " << d.parsed.group << " | Needs: " << join(d.need) << "\n";
    if (isSnake) {
        for (size_t i = 0; i < min<size_t>(3, d.ranked.size()); ++i)
            cout << "  " << setw(3) << (int)(d.ranked[i].p * 100 + 0.5) << "%  " << d.ranked[i].sp->name << "\n";
        cout << "Decision: " << venomLabel(d.venom) << "\n";
    }
    if (d.hospital.h) {
        cout << "Route -> " << d.hospital.h->name << " (" << fixed << setprecision(1)
             << d.hospital.route.km << " km, ~" << etaMinutes(d.hospital.route.km) << " min)\n";
    } else {
        cout << "No matching hospital in range. Escalate to 108.\n";
    }
    return d;
}

void tests() {
    auto d1 = run("Thin black snake with white lines, bit me at night while sleeping on the floor");
    assert(d1.parsed.group == "snake" && d1.ranked[0].sp->id == "krait" && d1.venom == Venom::Unknown);
    assert(d1.hospital.h && d1.hospital.h->name == "District Hospital");

    auto d2 = run("Black snake raised its head with a hood and was hissing in the field");
    assert(d2.ranked[0].sp->id == "cobra" && d2.venom == Venom::Neuro);
    assert(d2.hospital.h && d2.hospital.h->name == "District Hospital");

    auto d3 = run("Small brown insect with tail curled over its back");
    assert(d3.parsed.group == "scorpion" && d3.hospital.h->name == "District Hospital");

    auto d4 = run("Stray dog bit my leg");
    assert(d4.parsed.group == "dog" && d4.hospital.h->name == "Community Health Centre");

    auto d5 = run("Bees, many stings on face and arms, swelling");
    assert(d5.parsed.group == "bee" && d5.hospital.h->name == "PHC, Village Sector 4");
    assert(contains(d5.parsed.clues.symptoms, "Swelling"));

    auto d6 = run("Black snake raised its head with a hood and was hissing in the field", {"District Hospital"});
    assert(d6.hospital.h && d6.hospital.h->name == "Medical College Hospital");

    auto d7 = run("I walked past some plants and something bit me");
    assert(d7.parsed.group == "unknown");

    cout << "\nAll 7 tests passed.\n";
}

int main(int argc, char** argv) {
    if (argc == 1) { tests(); return 0; }
    set<string> exclude;
    string desc;
    for (int i = 1; i < argc; ++i) {
        string a = argv[i];
        if (a == "--exclude" && i + 1 < argc) { exclude.insert(argv[++i]); continue; }
        desc += (desc.empty() ? "" : " ") + a;
    }
    run(desc, exclude);
    return 0;
}