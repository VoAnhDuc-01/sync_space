#include <bits/stdc++.h>
using namespace std;
#define fast_io ios_base::sync_with_stdio(false);cin.tie(NULL);
#define fi first
#define se second
using ll = long long;
const int MAXN = 1e7+5;
int prime[MAXN];
using db=double;
int main(){
    fast_io
    db a,x;
    cin>>a>>x;
    cout<<  (a+sin(x)) / sqrt(a*a + x*x +1);
}
