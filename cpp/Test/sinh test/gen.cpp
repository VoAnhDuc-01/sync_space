#include <bits/stdc++.h>
#include <windows.h>
using namespace std;
using ll=long long;
#define rand(l, r) uniform_int_distribution<int64_t> (l, r)(rng)
mt19937 rng(chrono::steady_clock::now().time_since_epoch().count());

const int MOD = 1e9+7;
const int INF_INT = 2e9;
const ll INF_LL = 2e18;

void makefile(ofstream &inp) {
    ll a = rand(1,2e8);
    inp << a;
}

signed main() {
    cin.tie(nullptr)->sync_with_stdio(false);
    int test = 6, temp = 0;
    string input,output;
    for (int i = 1; i <= test; i++) {
        system(("mkdir test" + to_string(i+temp)).c_str());
        input = "test" + to_string(i+temp) + ".INP";
        output = "test" + to_string(i+temp) + ".OUT";
        ofstream Input(input.c_str());
        makefile(Input);
        Input.close();
        system(("chinh.exe < " + input + " > " + output).c_str());
    }
    return 0;
}