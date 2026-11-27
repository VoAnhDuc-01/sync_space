#include <bits/stdc++.h>
using namespace std;\
const int oo = 9999999;
int n,m,q,Trace[10001];
vector <pair<int,int>> vt[10001];
bool check[10000];
void INP()
{
	cin>>n>>m>>q;
	for (int i=1;i<=m;i++)
	{
		int x,y,w;
		cin>>x>>y>>w;
		vt[x].push_back({y,w});
		vt[y].push_back({x,w});
	}
	for (int j =1;j<=q;j++)
	{
		int u,v;
		cin>>u>>v;
		vt[u].push_back(v);
	}
}
void init()
{
	for (int i=1;i<=n;i++)
	{
		check[i] = false;
		Trace[i] = -1;
		d[i] =oo;
	}
}
int meum()
{
	for (int i =1;i<=n;i++)
	{
		if (!check[i] && d[i] < MAX_INT)
		{
			d[i] = MAX_INT;
			check[i] = true; 
		}
	}
}
void dijkstra(int a)
{
	d[u] = 1;
	int dcd = n;
	while (!dcd)
	{
		check[a] = true;
		vt.push_back(d[a]);
	}
}
int main()
{
	ios_base::sync_with_stdio(false);
	cin.tie(0);
	cout.tie(0);
	freopem("VANCHUYEN.INP","r",stdin);
	freopen("VANCHUYEN.OUT","w",stdout);
	INP()
	dijkstra(1);
}
