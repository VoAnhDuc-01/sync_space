#include <bits/stdc++.h>
using namespace std;
#define fast_io ios_base::sync_with_stdio(false);cin.tie(NULL);
#define fi first
#define se second
using ll = long long;
const int MAXN = 1e7+5;
int prime[MAXN];

int main(){
    int n;cin>>n;
    map<int,int> mp;
     int d=0;
     for(int i=0;i<n;i++)
    {
        int x;cin>>x;
        mp[x]++;
        if(mp[x]==2) d++;
     //   cout<<x
    }
   /* for(auto x:mp)
    {
        cout<<x.fi<<" "<<x.se<<endl;
        
    } */ cout<<d;
}
