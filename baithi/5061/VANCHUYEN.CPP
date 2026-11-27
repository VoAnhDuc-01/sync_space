#include <bits/stdc++.h>
using namespace std;
#define MAX 10001
#define INF 1e9
#define ll long long
#define F(i,a,b) for(long long i=a;i<=b;i++)
int n,m,q, c[MAX][MAX], trace[MAX][MAX], s[MAX], f[MAX];

void nhap(){
	cin>>n>>m>>q;
	F(u,1,n)
		F(v,1,n)
			if(u==v)
				c[u][v]=0;
			else c[u][v]=INF;
	F(i,1,m){
		int u,v; cin>>u>>v>>c[u][v];
	}
	F(i,1,q)
		cin>>s[i]>>f[i];

}
void tim(){
	memset(trace, 0, sizeof(trace));
	F(u,1,n)
		F(v,1,n)
			trace[u][v]=v;
	F(k,1,n)
		F(u,1,n)
			F(v,1,n){
				if(c[u][v]>c[u][k]+ c[k][v]){
					c[u][v]= c[u][k]+ c[k][v];
					trace[u][v]= trace[u][k];
				}
			}
}
void in(){
	F(i,1,q){
		if(c[s[i]][f[i]]==INF)
			cout<<-1<<endl;
		else 
			cout<< c[s[i]][f[i]]<<endl;
	}
}
int main(){
	freopen("VANCHUYEN.INP","r",stdin);
	freopen("VANCHUYEN.OUT", "w", stdout);
	nhap();
	tim();
	in();
}
