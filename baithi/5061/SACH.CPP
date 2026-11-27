#include <bits/stdc++.h>
using namespace std;
#define MAX 10001
#define INF 1e9
#define ll long long
#define F(i,a,b) for(long long i=a;i<=b;i++)
string s;
ll n ,q, a[MAX], b[MAX];
bool doixung(int u, int v){
	while(u==INF){
		if(u==v or u-v==1) 
			return true;
		if(s[u]!= s[v])
			return false;
		u--; v--;
	}
}
int main(){
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT", "w", stdout);
	cin>>s>>q;
//	n= s.length()-1;
	F(i,1,q)
		cin>>a[i]>>b[i];
	
	F(i,1,q){
		int u, v;
		u= a[i]-1;
		v=b[i]-1;
		if(doixung(u,v))
			cout<<1<<endl;
		else cout<<0<<endl;
	}	
}


