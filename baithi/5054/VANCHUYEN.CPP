	#include<bits/stdc++.h>
	using namespace std;
	ifstream fi("VANCHUYEN.INP");
	ofstream fo("VANCHUYEN.OUT");
	long n,m,Q,A[10000][10000],d[10000];
	bool visited[10000];
	pair<long,long> p;
	
void nhapfile()	{
	int a,b,c;
	fi>>n>>m>>Q;
	for(int i=0;i<m;i++){
		fi>>a>>b>>c;
		A[a][b]=c;
		A[b][a]=c;
	}
}

long dijkstra(pair<int,int>p){
	queue <int> q;
		memset(d,1e6,sizeof(d));
		memset(visited,false,sizeof(visited));
		d[p.first]=0;
		q.push(p.first);
		while(!q.empty()){
			long top=q.front();
			visited[top]=true;
			for(int i=1;i<=n;i++){
				if(A[top][i]!=0 && visited[i]==false){
					d[i]=min(d[i],d[top]+A[top][i]);
					q.push(i);
				}
			}
			q.pop();
		}
		if(d[p.second]>=1e8) return -1;
		else return d[p.second];
}
	
int main(){
	nhapfile();
	for(int k=0;k<Q;k++){
		fi>>p.first>>p.second;
		fo<<dijkstra(p)<<endl;
	}
	return 0;
}
