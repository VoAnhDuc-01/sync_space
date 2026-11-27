#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using vi = vector<int>;
using pii = pair<int, int>;

#define fi first
#define se second

#ifndef _GLIBCXX_NO_ASSERT
#include <cassert>
#endif
#include <cctype>
#include <cerrno>
#include <cfloat>
#include <ciso646>
#include <climits>
#include <clocale>
#include <cmath>
#include <csetjmp>
#include <csignal>
#include <cstdarg>
#include <cstddef>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <ctime>
#include <cwchar>
#include <cwctype>

#if __cplusplus >= 201103L
#include <ccomplex>
#include <cfenv>
#include <cinttypes>
#include <cstdalign>
#include <cstdbool>
#include <cstdint>
#include <ctgmath>
#include <cuchar>
#endif

#include <algorithm>
#include <bitset>
#include <complex>
#include <deque>
#include <exception>
#include <fstream>
#include <functional>
#include <iomanip>
#include <ios>
#include <iosfwd>
#include <iostream>
#include <istream>
#include <iterator>
#include <limits>
#include <list>
#include <locale>
#include <map>
#include <memory>
#include <new>
#include <numeric>
#include <ostream>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <stdexcept>
#include <streambuf>
#include <string>
#include <typeinfo>
#include <utility>
#include <valarray>
#include <vector>

#if __cplusplus >= 201103L
#include <array>
#include <atomic>
#include <chrono>
#include <codecvt>
#include <condition_variable>
#include <forward_list>
#include <future>
#include <initializer_list>
#include <mutex>
#include <random>
#include <ratio>
#include <regex>
#include <scoped_allocator>
#include <system_error>
#include <thread>
#include <tuple>
#include <typeindex>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#endif

#if __cplusplus >= 201402L
#include <shared_mutex>
#endif

#if __cplusplus >= 201703L
#include <any>
#include <charconv>
#include <filesystem>
#include <optional>
#include <memory_resource>
#include <string_view>
#include <variant>
#endif

#if __cplusplus > 201703L
#include <bit>
#include <compare>
#include <concepts>
#if __cpp_impl_coroutine
# include <coroutine>
#endif
#include <numbers>
#include <ranges>
#include <span>
#include <stop_token>
#include <version>
#endif

#define fast_io cin.tie(0)->sync_with_stdio(0); 
#define fi first
#define se second
#define MOD 1000000007
#define endl "\n"
#define mp make_pair
#define pb push_back
#define file(x) if(fopen(x".INP","r")) {freopen(x".INP", "r", stdin); freopen(x".OUT", "w", stdout);}
#define vi vector<int>
#define vvi vector<vector<int>>
#define vpii vector<pair<int, int>>
#define mpi map<int, int>
#define si set<int>
#define str string
#define FOR(i, n) for (int i = 0; i < n; i++)
#define FORD(i, a, b) for (int i = a; i <= b; i++)
#define REV(i, n) for (int i = n; i >= 0; i--)
#define REVD(i, a, b) for (int i = a; i >= b; i--)
#define fi first
#define se second
#define all(a) (a).begin(), (a).end()
#define rall(a) (a).rbegin(), (a).rend()
#define mci map<char, int>
#define msi map<string, int>
#define pii pair<int, int>
#define TASKNAME ""
#define sx(a) sort((a).begin(), (a).end());
#define sxn(a) sort((a).rbegin(), (a).rend());
#define int long long
#define float double
#define bit(mask, i) ((mask >> i) & 1)
#define uniquev(v) sort(all(v)), (v).resize(unique(all(v)) - (v).begin())
#define __lcm(a, b) ((int64_t)(a) / __gcd((a), (b)) * (b))
#define endl "\n"
#define pb push_back
#define qi queue<int>
#define rand(l, r) uniform_int_distribution<int64_t>(l, r)(rng)
mt19937 rng(chrono::steady_clock::now().time_since_epoch().count());


void __print(long x) {cerr << x;}
void __print(unsigned x) {cerr << x;}
void __print(unsigned long x) {cerr << x;}
void __print(unsigned long long x) {cerr << x;}
void __print(const string &x) {cerr << '\"' << x << '\"';}
void __print(bool x) {cerr << (x ? "true" : "false");}
template<typename T, typename V>
void __print(const pair<T, V> &x) {cerr << '{'; __print(x.first); cerr << ','; __print(x.second); cerr << '}';}
template<typename T>
void __print(const T &x) {int f = 0; cerr << '{'; for (auto &i: x) cerr << (f++ ? "," : ""), __print(i); cerr << "}";}
void _print() {cerr << "]\n";}
template <typename T, typename... V>
void _print(T t, V... v) {__print(t); if (sizeof...(v)) cerr << ", "; _print(v...);}
#ifndef ONLINE_JUDGE
#define debug(x...) cerr << "[" << #x << "] = ["; _print(x)
#else
#define debug(x...)
#endif
#define ms(a,n) memset(a, n,sizeof(a))
#define ins insert
#define sz(x) (int)(x.size())
#define name "data"
#define endl "\n"
const int32_t IINF = 0x3f3f3f3f;
const int64_t LLINF = 0x3f3f3f3f3f3f3f3f;


/*Pragma*/

#pragma GCC optimize(2)
#pragma GCC optimize(3)  // 火车头
#pragma GCC target("avx")
#pragma GCC optimize("Ofast")
#pragma GCC optimize("inline")
#pragma GCC optimize("-fgcse")
#pragma GCC optimize("-fgcse-lm")
#pragma GCC optimize("-fipa-sra")
#pragma GCC optimize("-ftree-pre")
#pragma GCC optimize("-ftree-vrp")
#pragma GCC optimize("-fpeephole2")
#pragma GCC optimize("-ffast-math")
#pragma GCC optimize("-fsched-spec")
#pragma GCC optimize("-falign-jumps")
#pragma GCC optimize("-falign-loops")
#pragma GCC optimize("-falign-labels")
#pragma GCC optimize("-fdevirtualize")
#pragma GCC optimize("-fcaller-saves")
#pragma GCC optimize("-fcrossjumping")
#pragma GCC optimize("-fthread-jumps")
#pragma GCC optimize("-funroll-loops")
#pragma GCC optimize("-fwhole-program")
#pragma GCC optimize("-freorder-blocks")
#pragma GCC optimize("-fschedule-insns")
#pragma GCC optimize("inline-functions")
#pragma GCC optimize("-ftree-tail-merge")
#pragma GCC optimize("-fschedule-insns2")
#pragma GCC optimize("-fstrict-aliasing")
#pragma GCC optimize("-fstrict-overflow")
#pragma GCC optimize("-falign-functions")
#pragma GCC optimize("-fcse-skip-blocks")
#pragma GCC optimize("-fcse-follow-jumps")
#pragma GCC optimize("-fsched-interblock")
#pragma GCC optimize("-fpartial-inlining")
#pragma GCC optimize("-freorder-functions")
#pragma GCC optimize("-findirect-inlining")
#pragma GCC optimize("-fhoist-adjacent-loads")
#pragma GCC optimize("-frerun-cse-after-loop")
#pragma GCC optimize("inline-small-functions")
#pragma GCC optimize("-finline-small-functions")
#pragma GCC optimize("-ftree-switch-conversion")
#pragma GCC optimize("-foptimize-sibling-calls")
#pragma GCC optimize("-fexpensive-optimizations")
#pragma GCC optimize("-funsafe-loop-optimizations")
#pragma GCC optimize("inline-functions-called-once")
#pragma GCC optimize("-fdelete-null-pointer-checks")
#pragma GCC optimize("Ofast,no-stack-protector,unroll-loops,fast-math")
#pragma GCC target("sse,sse2,sse3,ssse3,sse4.1,sse4.2,avx,avx2,popcnt,tune=native")

/*define*/
#define fd(c, a, b) for (register int c = b; c >= a; c--)
#define mp make_pair
#define pb push_back
#define vi vector<int>
#define int long long
#define il inline
#define ri register
#define aint(a) a.begin(), a.end()
#define fr(a) freopen(a, "r", stdin)
#define fo(a) freopen(a, "w", stdout);
#define lowbit(x) (x & -x)
#define ls(x) x << 1
#define rs(x) x << 1 | 1
#define co const
    il int Xor(const int x,const int y){return x^y;};
    il int toXor(int &x,const int y){return x=(x^y);};
    il int And(const int x,const int y){return x&y;};
    il int toAnd(int &x,const int y){return x=(x&y);};
    il int Or(const int x,const int y){return x|y;};
    il int toOr(int &x,const int y){return x=(x|y);};
    il int popcnt(const int x){return __builtin_popcount(x);}
 
 
namespace FastIO{
    il int read() {ri int ans = 0;ri char c = getchar();ri bool neg = 0;while ((c < '0') | (c > '9')) neg ^= !(c ^ '-'), c = getchar();while ((c >= '0') & (c <= '9')) ans = (ans << 3) + (ans << 1) + c - 48, c = getchar();return neg ? -ans : ans;}
    il void write(ri int x) {if (x < 0)x = -x, putchar('-');if (x > 9)write(x / 10);putchar(x % 10 + '0');}
    il void writes(ri int x) {write(x);putchar(' ');}
    il void writed(ri int x) {write(x);putchar('\n');}
}
 
using namespace FastIO;
 
namespace Mod{
    template<int mod>
    inline unsigned int down(unsigned int x) {
        return x >= mod ? x - mod : x;
    }
    template<int mod>
    struct Modint {
        unsigned int x;
        Modint() = default;
        Modint(unsigned int x) : x(x) {}
        friend std::istream& operator>>(std::istream& in, Modint& a) {return in >> a.x;}
        friend std::ostream& operator<<(std::ostream& out, Modint a) {return out << a.x;}
        friend Modint operator+(Modint a, Modint b) {return down<mod>(a.x + b.x);}
        friend Modint operator-(Modint a, Modint b) {return down<mod>(a.x - b.x + mod);}
        friend Modint operator*(Modint a, Modint b) {return 1LL * a.x * b.x % mod;}
        friend Modint operator/(Modint a, Modint b) {return a * ~b;}
        friend Modint operator^(Modint a, int b) {Modint ans = 1; for(; b; b >>= 1, a *= a) if(b & 1) ans *= a; return ans;}
        friend Modint operator~(Modint a) {return a ^ (mod - 2);}
        friend Modint operator-(Modint a) {return down<mod>(mod - a.x);}
        friend Modint& operator+=(Modint& a, Modint b) {return a = a + b;}
        friend Modint& operator-=(Modint& a, Modint b) {return a = a - b;}
        friend Modint& operator*=(Modint& a, Modint b) {return a = a * b;}
        friend Modint& operator/=(Modint& a, Modint b) {return a = a / b;}
        friend Modint& operator^=(Modint& a, int b) {return a = a ^ b;}
        friend Modint& operator++(Modint& a) {return a += 1;}
        friend Modint& operator--(Modint& a) {return a -= 1;}
        friend bool operator==(Modint a, Modint b) {return a.x == b.x;}
        friend bool operator!=(Modint a, Modint b) {return !(a == b);}
        friend bool operator<(Modint a, Modint b) {return (a.x<b.x);}
        friend bool operator>(Modint a, Modint b) {return (a.x>b.x);}
    };
    typedef Modint<998244353> _int;
}
 
/*Namespace*/
 
 
bitset<100005> t[22];
 

int n,m;
vector<int> adj[100005];
void inp() {
    cin>>n>>m;
    while(m--)
    {
        int x,y;cin>>x>>y;
        adj[x].push_back(y);
        adj[y].push_back(x);
    }
}

const int MAX = 1e7;
vector<int> sum(MAX+1,1);

void nhap()
{
    #ifndef ONLINE_JUDGE
    freopen("tophucthinh.inp", "r", stdin);
    freopen("tophucthinh.out", "w", stdout);
    #endif
}


void resolve() {
    for (int i=2;i<=MAX;i++) 
    {
        for (int j=i;j<=MAX;j+=i) sum[j]+=i;
    }
}

signed main(){
    int n; cin >> n;
    vector<int> a(n);
    for (auto &x:a) cin>>x;
    int max = 0, ans = 0; resolve();
    for (auto &x:a) 
    {
        int current = sum[x];
        if (current > max) 
        {
            max = current;
            ans = x;
        }
    } cout <<ans;
    return 0;
}