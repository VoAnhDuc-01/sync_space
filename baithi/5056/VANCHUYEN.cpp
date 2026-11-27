#include<bits/stdc++.h>
using namespace std;
#define ll long long;
long long n,m,q,A[10001][10001],B[10001][2];

int tim(){
	for (long long k = 1;k<=n;k++){
		for (long long i = 1;i<=n;i++){
			for (long long j = 1;j<=n;j++){
				if (A[i][j] > A[i][k] + A[k][j])
				A[i][j] = A[i][k] + A[k][j];
			}
		}
	}
}

int main(){
	freopen("VANCHUYEN.INP","r",stdin);
	freopen("VANCHUYEN.OUT","w",stdout);
	cin >> n >> m >> q;
	for (long long i = 1;i<=n;i++){
		for (long long j = 1;j<=n;j++){
			if (i == j) A[i][j] = 0;
			else A[i][j] = 1e9;
		}
	}
	int u,v,z;
	for (long long i = 1;i<=m;i++){
		cin >> u >> v >> z;
		A[v][u] = z;
		A[u][v] = z;
	}
	for (long long i = 1;i<=q;i++){
		cin >> B[i][1] >> B[i][2];
	}
	tim();
	for (long long i = 1;i<=q;i++){
		if (A[B[i][1]][B[i][2]] == 1e9) cout << -1 << endl;
		else cout << A[B[i][1]][B[i][2]] << endl;
	}
}
