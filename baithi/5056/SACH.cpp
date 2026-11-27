#include<bits/stdc++.h>
using namespace std;
#define ll long long;
string A;
long long n, C[100001][2];

bool doixung(long long u ,long long v ){
	string B = "",D = "";
	for (long long i = u;i<=v;i++){
		B = B + A[i-1];
	}
	for (long long i = 0;i<=B.length()-1;i++){
		D = B[i] + D;
	}
	if (B == D) return true;
	else return false;
}

int main(){
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT","w",stdout);
	getline(cin , A);
	cin >> n;
	for (long long i = 1;i<=n;i++){
		cin >> C[i][1] >> C[i][2];
	}
	for (long long i = 1;i<=n;i++){
		if (doixung(C[i][1], C[i][2])) cout << '1' << endl;
		else cout << '0' << endl;
	}
}
