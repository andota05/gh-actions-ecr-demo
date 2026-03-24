# gh-actions-ecr-demo

GitHub Actions で ECR デプロイデモ用

## はじめに

- 手動から始まり最終的にGitHub Actionsで自動化まで目指したいと思います

## ゴール1：手動でローカルからECRにpush

### 前提

- AWS IAMユーザーで適切なユーザーを作成済み
- aws cliを使える
- プロファイル(credentials、config)は設定している
- ECRリポジトリ作成済み

　1. aws cliでログイン

```bash
aws ecr get-login-password --region <リージョン> --profile <IAMユーザ> | \
docker login --username AWS --password-stdin <AWS_ACCOUNT_ID>.dkr.ecr.<リージョン>.amazonaws.com
```

　2. Dockerfileからイメージをビルド

```bash
docker build -t <イメージ名> <Dockerfileがあるディレクトリパス>

# 例:イメージ名を my-app としてビルド
docker build -t my-app .
```

　3. Docker イメージに ECR 用タグをつける

```bash
docker tag <イメージ名> <AWS_ACCOUNT_ID>.dkr.ecr.<リージョン>.amazonaws.com/<ECRリポジトリ名>:<タグ>
```

　4.Docker イメージを ECR に push

```bash
docker push <AWS_ACCOUNT_ID>.dkr.ecr.<リージョン>.amazonaws.com/<ECRリポジトリ名>:<タグ>
```

　5. 確認

```bash
aws ecr describe-images --repository-name <ECRリポジトリ名>

# 該当のイメージ情報がjsonっぽい形式で情報が出力されていればＯＫ
```

## 参考

- [GitHub Actions ドキュメント](https://docs.github.com/ja/actions)
- [アマゾン ウェブ サービスでの OpenID Connect の構成](https://docs.github.com/ja/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws)
- [GitHub Actions で AWS と連携する CI/CD 環境を構築する](https://zenn.dev/azunyan/articles/072b9644c17be9)
