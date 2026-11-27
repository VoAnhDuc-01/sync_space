#include <bits/stdc++.h>
using namespace std;
const int inf = 1e5+5;
int main(){
	int n, s[inf], f[inf], k = 1, dem = 0;
	string a[inf];
	int x = 1, vt = 0;
	freopen("PHONGHOP.inp" , "r" , stdin);
	freopen("PHONGHOP.out" , "w" , stdout);
	cin >> n; 
	for (int i = 1; i <= n; i++) cin >> s[i] >> f[i];
	for (int i = 1; i < n; i++){
		for (int j = i+1; j <= n; j++)
			if (f[i] <= s[j]  and s[j] > s[i] and s[j] > s[x] and f[j] > f[x] ) {
				k++;
				x = j;
			}
		dem = max(dem,k);
		k = 1;
	}
		cout << dem ;
	}



