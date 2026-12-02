#include <bits/stdc++.h>
using namespace std;
#define fast_io ios_base::sync_with_stdio(false);cin.tie(NULL);
#define fi first
#define se second
using ll = long long;
const int MAXN = 1e7+5;
int prime[MAXN];

int main(){
    int n;cin>>n;ll tong=0; 
    vector<int> a(n);
    for(auto &x:a) cin>>x;

    for(auto &x:a) tong+=x;
    double tb= tong/n;ll d=0;
 for(auto &x:a) 
    {
        if(x>tb) d++;
    }cout<<d<<endl;
    for(auto &x:a) 
    {
        if(x>tb) cout<<x<<" ";
    } if(d==0) cout<<-1;


}
