#include<bits/stdc++.h>
using namespace std;
#define ll long long;
long long n,A[10001][2],F[10001],Trace[1000],D[10001][2];

int tim(){
	for (long long i = 1;i<=n;i++){
		for (long long j = 1;j<i;j++){
			if (A[i][1] >= A[j][2]){
				if (F[j] + 1 > F[i]){
					F[i] = F[j] + 1;
					Trace[i] = j;
				}
			}
		}
	}
}

int main(){
	freopen("PHONGHOP.INP","r",stdin);
	freopen("PHONGHOP.OUT","w",stdout);
	cin >> n;
	for (long long i = 1;i<=n;i++){
		cin >> A[i][1] >> A[i][2];
		D[i][1] = A[i][1];
		D[i][2] = A[i][2];
		F[i] = 1;
		Trace[i] = 0;
	}
	for (long long i = 1;i<n;i++){
		for (long long j = i+1;j<=n;j++){
			if(A[i][1] > A[j][2]){
				long long t = A[i][1];
				A[i][1] = A[j][1];
				A[j][1] = t;
				t = A[i][2];
				A[i][2] = A[j][2];
				A[j][2] = t;
			}
		}
	}
	tim();
	long long max = -1e9,y;
	for (long long i = 1;i<=n;i++){
		if ( F[i] > max ){
			max = F[i];
			y = i;
		}
	}
	cout << max << endl;
	long long C[10001],i = 1;
	do{
		C[i] = y;
		y = Trace[y];
		i++;
	}while(y != 0);
	for (long long j = i-1;j>=1;j--){
		for (long long u = 1;u<=n;u++){
			if (A[C[j]][1] == D[u][1] && A[C[j]][2] == D[u][2]){
				cout << u << endl;
				break;
			}
		}
	}
}
